import { io } from "socket.io-client";
import type {
  ChatMessage,
  CreateRoomResponse,
  JoinRoomResponse,
  RoomInfoResponse,
} from "./types";

export const socket = io(
  import.meta.env.VITE_SERVER_URL ?? "http://localhost:3000",
);

const subscribe = <T = void>(event: string, cb: (data: T) => void) => {
  socket.on(event, cb);
  return () => {
    socket.off(event, cb);
  };
};

export const createRoom = (cb: (res: CreateRoomResponse) => void) =>
  socket.emit("room:create", {}, cb);

export const getRoomInfo = (
  roomId: string,
  cb: (res: RoomInfoResponse) => void,
) => socket.emit("room:info", { roomId }, cb);

export const joinRoom = (
  roomId: string,
  name: string,
  clientId: string,
  cb: (res: JoinRoomResponse) => void,
) => socket.emit("room:join", { roomId, name, clientId }, cb);

export const leaveRoom = () => socket.emit("room:leave");

export const onPeerJoined = (
  cb: (data: { socketId: string; name: string }) => void,
) => subscribe("room:peer-joined", cb);

export const onPeerLeft = (cb: (data: { socketId: string }) => void) =>
  subscribe("room:peer-left", cb);

export const onReconnect = (cb: () => void) => {
  socket.io.on("reconnect", cb);
  return () => {
    socket.io.off("reconnect", cb);
  };
};

export const sendOffer = (offer: RTCSessionDescriptionInit) =>
  socket.emit("signal:offer", { offer });

export const sendAnswer = (answer: RTCSessionDescriptionInit) =>
  socket.emit("signal:answer", { answer });

export const sendIceCandidate = (candidate: RTCIceCandidateInit) =>
  socket.emit("signal:ice-candidate", { candidate });

export const onOffer = (
  cb: (data: { offer: RTCSessionDescriptionInit; from: string }) => void,
) => subscribe("signal:offer", cb);

export const onAnswer = (
  cb: (data: { answer: RTCSessionDescriptionInit; from: string }) => void,
) => subscribe("signal:answer", cb);

export const onIceCandidate = (
  cb: (data: { candidate: RTCIceCandidateInit; from: string }) => void,
) => subscribe("signal:ice-candidate", cb);

export const sendChatMessage = (
  text: string,
  cb: (message?: ChatMessage) => void,
) => socket.emit("chat:message", { text }, cb);

export const requestChatHistory = (
  cb: (res: { messages: ChatMessage[] }) => void,
) => socket.emit("chat:history", {}, cb);

export const onChatMessage = (cb: (message: ChatMessage) => void) =>
  subscribe("chat:message", cb);

export const requestSyncState = (
  cb: (data: { state: Uint8Array | null }) => void,
) => socket.emit("sync:request-state", {}, cb);

export const sendSyncUpdate = (update: Uint8Array) =>
  socket.emit("sync:update", { update });

export const onSyncUpdate = (cb: (data: { update: Uint8Array }) => void) =>
  subscribe("sync:update", cb);

export const sendAwarenessUpdate = (update: Uint8Array) =>
  socket.emit("awareness:update", { update });

export const onAwarenessUpdate = (cb: (data: { update: Uint8Array }) => void) =>
  subscribe("awareness:update", cb);

export const requestAwareness = () => socket.emit("awareness:query");

export const onAwarenessRequest = (cb: () => void) =>
  subscribe("awareness:query", cb);
