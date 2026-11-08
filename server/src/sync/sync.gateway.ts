import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import * as Y from 'yjs';
import { RoomStoreService } from '../room/room-store.service.js';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN,
  },
})
export class SyncGateway {
  constructor(private readonly roomStore: RoomStoreService) {}

  @SubscribeMessage('sync:request-state')
  handleRequestState(@ConnectedSocket() client: Socket) {
    const room = this.roomStore.get(client.data.roomId);
    return { state: room ? Y.encodeStateAsUpdate(room.ydoc) : null };
  }

  @SubscribeMessage('sync:update')
  handleUpdate(
    @MessageBody() data: { update: Uint8Array },
    @ConnectedSocket() client: Socket,
  ) {
    const room = this.roomStore.get(client.data.roomId);
    if (!room) return;

    Y.applyUpdate(room.ydoc, new Uint8Array(data.update));
    client.to(room.roomId).emit('sync:update', { update: data.update });
  }

  @SubscribeMessage('awareness:update')
  handleAwarenessUpdate(
    @MessageBody() data: { update: Uint8Array },
    @ConnectedSocket() client: Socket,
  ) {
    const roomId = client.data.roomId;
    if (!roomId) return;
    client.to(roomId).emit('awareness:update', { update: data.update });
  }

  @SubscribeMessage('awareness:query')
  handleAwarenessQuery(@ConnectedSocket() client: Socket) {
    const roomId = client.data.roomId;
    if (!roomId) return;
    client.to(roomId).emit('awareness:query');
  }
}
