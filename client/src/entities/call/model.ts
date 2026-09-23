export type CallStatus = "idle" | "connecting" | "connected" | "disconnected";

export interface CallState {
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  status: CallStatus;
  isMicOn: boolean;
  isCameraOn: boolean;
}

export const initialCallState: CallState = {
  localStream: null,
  remoteStream: null,
  status: "idle",
  isMicOn: true,
  isCameraOn: true,
};

export interface ChatMessage {
  text: string;
  sender: string;
  createdAt: number;
}
