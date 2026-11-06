import { useRoomInfo } from "@/features/join-room/useRoomInfo";
import { getStoredName } from "@/features/join-room/model/storedName";
import { RoomUnavailable, Status } from "../RoomNotices";
import { NameForm } from "./NameForm";

interface NameStepProps {
  roomId: string;
  onSubmit: (name: string) => void;
}

export const NameStep = ({ roomId, onSubmit }: NameStepProps) => {
  const info = useRoomInfo(roomId);

  if (info === "loading") return <Status text="Проверяем комнату..." />;
  if (info !== "open") return <RoomUnavailable reason={info} />;

  return (
    <div className="mt-24 flex flex-col items-center gap-4">
      <h2 className="text-xl">Вход в комнату</h2>
      <NameForm
        onSubmit={onSubmit}
        initialName={getStoredName()}
        submitLabel="Войти"
      />
    </div>
  );
};
