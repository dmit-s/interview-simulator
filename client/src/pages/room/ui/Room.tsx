import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { socket } from "@/shared/api/socket";
import { VideoPanel } from "./VideoPanel";
import { ChatPanel } from "./ChatPanel";
import { EditorPanel } from "./EditorPanel";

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
    <div className="flex flex-col">
      <div className="flex h-full">
        <div className="flex-auto">
          <EditorPanel roomId={roomId} />
        </div>
        <div className="flex-1/4">
          <ChatPanel roomId={roomId} sender="Alex" />
        </div>
      </div>
      <VideoPanel roomId={roomId} isInitiator={isInitiator} />
    </div>
  );
};
