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

interface RoomState {
  roomId: string;
  participants: Map<string, { name: string }>;
}

@WebSocketGateway({ cors: { origin: '*' } })
export class RoomGateway implements OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private rooms = new Map<string, RoomState>();

  @SubscribeMessage('room:join')
  handleJoin(
    @MessageBody() data: { roomId?: string; name: string },
    @ConnectedSocket() client: Socket,
  ) {
    const roomId = data.roomId ?? randomUUID();

    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, { roomId, participants: new Map() });
    }

    const room = this.rooms.get(roomId)!;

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

    const room = this.rooms.get(roomId);
    if (!room) return;

    room.participants.delete(client.id);

    if (room.participants.size === 0) {
      this.rooms.delete(roomId);
    } else {
      client.to(roomId).emit('room:peer-left', { socketId: client.id });
    }
  }
}
