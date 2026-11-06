import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { RoomStoreService } from './room-store.service.js';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN,
  },
})
export class RoomGateway implements OnGatewayDisconnect {
  constructor(private readonly roomStore: RoomStoreService) {}

  @SubscribeMessage('room:create')
  handleCreate() {
    const room = this.roomStore.create();
    return { roomId: room.roomId };
  }

  @SubscribeMessage('room:info')
  handleInfo(@MessageBody() data: { roomId: string }) {
    const room = this.roomStore.get(data.roomId);
    if (!room) return { status: 'not-found' };
    return {
      status: room.participants.size >= 2 ? 'full' : 'open',
    };
  }

  @SubscribeMessage('room:join')
  handleJoin(
    @MessageBody() data: { roomId: string; name: string; clientId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const room = this.roomStore.get(data.roomId);
    if (!room) return { ok: false, reason: 'not-found' };

    const isReturning = room.participants.has(data.clientId);
    if (!isReturning && room.participants.size >= 2) {
      return { ok: false, reason: 'full' };
    }

    this.roomStore.cancelDelete(room.roomId);
    room.participants.set(data.clientId, {
      name: data.name,
      socketId: client.id,
    });
    client.join(room.roomId);

    if (!isReturning) {
      const message = this.roomStore.addMessage(room.roomId, {
        text: `${data.name} зашёл в комнату`,
        sender: 'system',
        system: true,
      });
      client.to(room.roomId).emit('chat:message', message);
    }

    client.data.roomId = room.roomId;
    client.data.clientId = data.clientId;

    client.to(room.roomId).emit('room:peer-joined', {
      socketId: client.id,
      name: data.name,
    });

    return {
      ok: true,
      participants: Array.from(room.participants.values()).map((p) => ({
        socketId: p.socketId,
        name: p.name,
      })),
    };
  }

  @SubscribeMessage('room:leave')
  handleLeave(@ConnectedSocket() client: Socket) {
    this.removeParticipant(client);
  }

  handleDisconnect(client: Socket) {
    this.removeParticipant(client);
  }

  private removeParticipant(client: Socket) {
    const { roomId, clientId } = client.data;
    if (!roomId) return;

    client.data.roomId = undefined;
    client.data.clientId = undefined;
    void client.leave(roomId);

    const room = this.roomStore.get(roomId);
    const participant = room?.participants.get(clientId);
    if (!room || !participant) return;

    if (participant.socketId !== client.id) return;

    room.participants.delete(clientId);

    if (room.participants.size === 0) {
      this.roomStore.scheduleDelete(roomId);
      return;
    }

    client.to(roomId).emit('room:peer-left', { socketId: client.id });
    const message = this.roomStore.addMessage(roomId, {
      text: `${participant.name} вышел из комнаты`,
      sender: 'system',
      system: true,
    });
    client.to(roomId).emit('chat:message', message);
  }
}
