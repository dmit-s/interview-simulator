import { useEffect, useState } from "react";
import { joinRoom, leaveRoom, onReconnect } from "@/shared/api/socket";
import type { JoinRoomResponse } from "@/shared/api/types";
import { getClientId } from "./model/storedName";

interface JoinState {
  response: JoinRoomResponse;
  session: number;
}

let pendingLeave: ReturnType<typeof setTimeout>;

export const useJoinRoom = (roomId: string, name: string) => {
  const [joined, setJoined] = useState<JoinState | null>(null);

  useEffect(() => {
    clearTimeout(pendingLeave);
    let cancelled = false;

    const join = () =>
      joinRoom(roomId, name, getClientId(), (response) => {
        if (cancelled) return;
        setJoined((prev) => ({ response, session: (prev?.session ?? 0) + 1 }));
      });

    join();
    const unsubReconnect = onReconnect(join);

    return () => {
      cancelled = true;
      unsubReconnect();
      pendingLeave = setTimeout(leaveRoom, 0);
    };
  }, [roomId, name]);

  if (!joined) return { status: "joining" } as const;

  const { response, session } = joined;

  if (!response.ok) {
    return { status: "unavailable", reason: response.reason } as const;
  }

  return {
    status: "joined",
    isInitiator: response.participants.length > 1,
    session,
  } as const;
};
