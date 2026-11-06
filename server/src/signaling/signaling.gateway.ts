import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN,
  },
})
export class SignalingGateway {
  @SubscribeMessage('signal:offer')
  handleOffer(
    @MessageBody() data: { offer: RTCSessionDescriptionInit },
    @ConnectedSocket() client: Socket,
  ) {
    this.relay(client, 'signal:offer', { offer: data.offer });
  }

  @SubscribeMessage('signal:answer')
  handleAnswer(
    @MessageBody() data: { answer: RTCSessionDescriptionInit },
    @ConnectedSocket() client: Socket,
  ) {
    this.relay(client, 'signal:answer', { answer: data.answer });
  }

  @SubscribeMessage('signal:ice-candidate')
  handleIceCandidate(
    @MessageBody() data: { candidate: RTCIceCandidateInit },
    @ConnectedSocket() client: Socket,
  ) {
    this.relay(client, 'signal:ice-candidate', { candidate: data.candidate });
  }

  relay(client: Socket, event: string, payload: object) {
    const roomId = client.data.roomId;
    if (!roomId) return;
    client.to(roomId).emit(event, { ...payload, from: client.id });
  }
}
