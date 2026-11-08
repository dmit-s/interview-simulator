import { Button } from "@/shared/ui/button";
import { useSocketConnected } from "@/shared/api/useSocketConnected";
import { InviteLink } from "../InviteLink";
import { EditorPanel } from "../EditorPanel";
import { ChatPanel } from "../ChatPanel";
import { VideoPanel } from "../VideoPanel";

interface RoomContentProps {
  roomId: string;
  isInitiator: boolean;
  session: number;
  userName: string;
  onLeave: () => void;
}

export const RoomContent = ({
  roomId,
  isInitiator,
  session,
  userName,
  onLeave,
}: RoomContentProps) => {
  const connected = useSocketConnected();

  return (
    <div className="flex flex-col h-full">
      {!connected && (
        <p className="rounded-md bg-amber-100 px-3 py-2 text-sm text-amber-900">
          Нет соединения с сервером, переподключаемся...
        </p>
      )}
      <div className="flex items-center gap-6 px-3 py-2">
        <InviteLink />
        <Button variant="outline" onClick={onLeave}>
          Выйти
        </Button>
      </div>
      <div className="flex-1 flex min-h-0 border-b-2">
        <div className="flex-1 w-[75%]">
          <EditorPanel roomId={roomId} session={session} userName={userName} />
        </div>
        <div className="max-w-100 w-[25%]">
          <ChatPanel session={session} />
        </div>
      </div>
      <VideoPanel roomId={roomId} isInitiator={isInitiator} session={session} />
    </div>
  );
};
