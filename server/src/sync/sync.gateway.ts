import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import * as Y from 'yjs';
import { RoomStoreService } from '../room/room-store.service.js';

@WebSocketGateway({ cors: { origin: '*' } })
export class SyncGateway {
  constructor(private readonly roomStore: RoomStoreService) {}

  @SubscribeMessage('sync:request-state')
  handleRequestState(@MessageBody() data: { roomId: string }) {
    const room = this.roomStore.get(data.roomId);
    if (!room) return { state: null };

    return { state: Y.encodeStateAsUpdate(room.ydoc) };
  }

  @SubscribeMessage('sync:update')
  handleUpdate(
    @MessageBody() data: { roomId: string; update: Uint8Array },
    @ConnectedSocket() client: Socket,
  ) {
    const room = this.roomStore.get(data.roomId);
    if (!room) return;

    Y.applyUpdate(room.ydoc, new Uint8Array(data.update));
    client.to(data.roomId).emit('sync:update', { update: data.update });
  }
}
