export interface Participant {
  socketId: string;
  name: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: string;
  ts: number;
  system?: boolean;
}
export interface Participant {
  socketId: string;
  name: string;
}

export type CreateRoomResponse = { roomId: string };

export type RoomInfoResponse = { status: "open" | RoomUnavailableReason };

export type RoomUnavailableReason = "full" | "not-found";

export type JoinRoomResponse =
  | { ok: true; participants: Participant[] }
  | { ok: false; reason: RoomUnavailableReason };
