import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { RoomStoreService } from '../room/room-store.service.js';

const MAX_TEXT_LENGTH = 2000;

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN,
  },
})
export class ChatGateway {
  constructor(private readonly roomStore: RoomStoreService) {}

  @SubscribeMessage('chat:message')
  handleMessage(
    @MessageBody() data: { text: string },
    @ConnectedSocket() client: Socket,
  ) {
    const { roomId, clientId } = client.data;
    const participant = this.roomStore.get(roomId)?.participants.get(clientId);
    const text = data.text?.trim().slice(0, MAX_TEXT_LENGTH);
    if (!participant || !text) return;

    const message = this.roomStore.addMessage(roomId, {
      text,
      sender: participant.name,
    });
    if (!message) return;

    client.to(roomId).emit('chat:message', message);
    return message;
  }

  @SubscribeMessage('chat:history')
  handleHistory(@ConnectedSocket() client: Socket) {
    const room = this.roomStore.get(client.data.roomId);
    return { messages: room?.messages ?? [] };
  }
}
