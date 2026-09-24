import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { randomUUID } from 'crypto';
import { RoomStoreService } from './room-store.service.js';

@WebSocketGateway({ cors: { origin: '*' } })
export class RoomGateway implements OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly roomStore: RoomStoreService) {}

  @SubscribeMessage('room:join')
  handleJoin(
    @MessageBody() data: { roomId?: string; name: string },
    @ConnectedSocket() client: Socket,
  ) {
    const roomId = data.roomId ?? randomUUID();
    const room = this.roomStore.getOrCreate(roomId);

    if (room.participants.size >= 2) {
      return { error: 'ROOM_FULL' };
    }

    room.participants.set(client.id, { name: data.name });
    client.join(roomId);
    client.data.roomId = roomId;

    client.to(roomId).emit('room:peer-joined', {
      socketId: client.id,
      name: data.name,
    });

    return {
      roomId,
      participants: Array.from(room.participants.entries()).map(([id, p]) => ({
        socketId: id,
        name: p.name,
      })),
    };
  }

  handleDisconnect(client: Socket) {
    const roomId = client.data.roomId;
    if (!roomId) return;

    const room = this.roomStore.get(roomId);
    if (!room) return;

    room.participants.delete(client.id);

    if (room.participants.size === 0) {
      this.roomStore.delete(roomId);
    } else {
      client.to(roomId).emit('room:peer-left', { socketId: client.id });
    }
  }
}
