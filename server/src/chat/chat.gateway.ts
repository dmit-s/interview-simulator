import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

interface ChatMessage {
  text: string;
  sender: string;
  ts: number;
}

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway {
  @SubscribeMessage('chat:message')
  handleMessage(
    @MessageBody() data: { roomId: string; text: string; sender: string },
    @ConnectedSocket() client: Socket,
  ) {
    const message: ChatMessage = {
      text: data.text,
      sender: data.sender,
      ts: Date.now(),
    };

    client.to(data.roomId).emit('chat:message', message);

    return message;
  }
}
