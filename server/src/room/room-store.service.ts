import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as Y from 'yjs';

export interface Participant {
  name: string;
  socketId: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: string;
  ts: number;
  system?: boolean;
}

export type NewMessagePayload = Omit<ChatMessage, 'id' | 'ts'>;

export interface RoomState {
  roomId: string;
  participants: Map<string, Participant>;
  ydoc: Y.Doc;
  messages: ChatMessage[];
}

const EMPTY_ROOM_TTL_MS = 60000;
const MAX_MESSAGES = 100;

@Injectable()
export class RoomStoreService {
  private rooms = new Map<string, RoomState>();
  private deleteTimers = new Map<string, NodeJS.Timeout>();

  create() {
    const room: RoomState = {
      roomId: randomUUID(),
      participants: new Map(),
      ydoc: new Y.Doc(),
      messages: [],
    };
    this.rooms.set(room.roomId, room);
    this.scheduleDelete(room.roomId);
    return room;
  }

  get(roomId: string) {
    return this.rooms.get(roomId);
  }

  scheduleDelete(roomId: string) {
    this.cancelDelete(roomId);
    this.deleteTimers.set(
      roomId,
      setTimeout(() => this.delete(roomId), EMPTY_ROOM_TTL_MS),
    );
  }

  cancelDelete(roomId: string) {
    const timer = this.deleteTimers.get(roomId);
    if (timer) clearTimeout(timer);
    this.deleteTimers.delete(roomId);
  }

  delete(roomId: string) {
    this.cancelDelete(roomId);
    this.rooms.get(roomId)?.ydoc.destroy();
    this.rooms.delete(roomId);
  }

  addMessage(roomId: string, msg: NewMessagePayload) {
    const room = this.rooms.get(roomId);
    if (!room) return;

    const message = { ...msg, id: randomUUID(), ts: Date.now() };
    room.messages.push(message);
    if (room.messages.length > MAX_MESSAGES) room.messages.shift();
    return message;
  }
}
