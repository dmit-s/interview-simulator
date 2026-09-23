import type { ChatMessage } from "@/entities/call/model";
import { io } from "socket.io-client";

export const socket = io("http://localhost:3000");

export const sendOffer = (roomId: string, offer: RTCSessionDescriptionInit) => {
  socket.emit("signal:offer", { roomId, offer });
};

export const sendAnswer = (
  roomId: string,
  answer: RTCSessionDescriptionInit,
) => {
  socket.emit("signal:answer", { roomId, answer });
};

export const sendIceCandidate = (
  roomId: string,
  candidate: RTCIceCandidateInit,
) => {
  socket.emit("signal:ice-candidate", { roomId, candidate });
};

export const onOffer = (
  cb: (data: { offer: RTCSessionDescriptionInit; from: string }) => void,
) => {
  socket.on("signal:offer", cb);
  return () => socket.off("signal:offer", cb);
};

export const onAnswer = (
  cb: (data: { answer: RTCSessionDescriptionInit; from: string }) => void,
) => {
  socket.on("signal:answer", cb);
  return () => socket.off("signal:answer", cb);
};

export const onIceCandidate = (
  cb: (data: { candidate: RTCIceCandidateInit; from: string }) => void,
) => {
  socket.on("signal:ice-candidate", cb);
  return () => socket.off("signal:ice-candidate", cb);
};

export const sendChatMessage = (
  roomId: string,
  text: string,
  sender: string,
  cb: (message: ChatMessage) => void,
) => {
  socket.emit("chat:message", { roomId, text, sender }, cb);
};

export const onChatMessage = (cb: (message: ChatMessage) => void) => {
  socket.on("chat:message", cb);
  return () => socket.off("chat:message", cb);
};
