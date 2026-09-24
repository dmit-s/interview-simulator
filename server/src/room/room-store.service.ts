import { Injectable } from '@nestjs/common';
import * as Y from 'yjs';

export interface Participant {
  name: string;
}

export interface RoomState {
  roomId: string;
  participants: Map<string, Participant>;
  ydoc: Y.Doc;
}

@Injectable()
export class RoomStoreService {
  private rooms = new Map<string, RoomState>();

  getOrCreate(roomId: string) {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, {
        roomId,
        participants: new Map(),
        ydoc: new Y.Doc(),
      });
    }
    return this.rooms.get(roomId)!;
  }

  get(roomId: string) {
    return this.rooms.get(roomId);
  }

  delete(roomId: string) {
    this.rooms.delete(roomId);
  }
}
