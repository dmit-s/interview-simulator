import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class SignalingGateway {
  @SubscribeMessage('signal:offer')
  handleOffer(
    @MessageBody() data: { roomId: string; offer: RTCSessionDescriptionInit },
    @ConnectedSocket() client: Socket,
  ) {
    client.to(data.roomId).emit('signal:offer', {
      offer: data.offer,
      from: client.id,
    });
  }

  @SubscribeMessage('signal:answer')
  handleAnswer(
    @MessageBody() data: { roomId: string; answer: RTCSessionDescriptionInit },
    @ConnectedSocket() client: Socket,
  ) {
    client.to(data.roomId).emit('signal:answer', {
      answer: data.answer,
      from: client.id,
    });
  }

  @SubscribeMessage('signal:ice-candidate')
  handleIceCandidate(
    @MessageBody() data: { roomId: string; candidate: RTCIceCandidateInit },
    @ConnectedSocket() client: Socket,
  ) {
    client.to(data.roomId).emit('signal:ice-candidate', {
      candidate: data.candidate,
      from: client.id,
    });
  }
}
