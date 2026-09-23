import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { socket } from "@/shared/api/socket";
import { VideoPanel } from "./VideoPanel";
import { ChatPanel } from "./ChatPanel";

export const RoomPage = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const [isInitiator, setIsInitiator] = useState<boolean | null>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    socket.emit("room:join", { roomId, name: "Alex" }, (response: any) => {
      if (response.error) return;

      setIsInitiator(response.participants.length === 2);
    });
  }, [roomId]);

  if (!roomId || isInitiator === null) return <p>Подключение...</p>;

  return (
    <>
      <VideoPanel roomId={roomId} isInitiator={isInitiator} />
      <ChatPanel roomId={roomId} sender="Alex" />
    </>
  );
};
