import { useSyncExternalStore } from "react";
import { socket } from "./socket";

const subscribe = (cb: () => void) => {
  socket.on("connect", cb);
  socket.on("disconnect", cb);
  return () => {
    socket.off("connect", cb);
    socket.off("disconnect", cb);
  };
};

export const useSocketConnected = () =>
  useSyncExternalStore(subscribe, () => socket.connected);
