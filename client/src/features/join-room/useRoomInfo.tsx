import { useEffect, useState } from "react";
import { getRoomInfo } from "@/shared/api/socket";
import type { RoomInfoResponse } from "@/shared/api/types";

export type RoomInfoStatus = "loading" | RoomInfoResponse["status"];

export const useRoomInfo = (roomId: string): RoomInfoStatus => {
  const [info, setInfo] = useState<RoomInfoResponse | null>(null);

  useEffect(() => {
    let cancelled = false;

    getRoomInfo(roomId, (res) => {
      if (!cancelled) setInfo(res);
    });

    return () => {
      cancelled = true;
    };
  }, [roomId]);

  return info?.status ?? "loading";
};
