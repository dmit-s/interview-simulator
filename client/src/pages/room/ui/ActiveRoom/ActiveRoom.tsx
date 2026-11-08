import { useNavigate } from "react-router-dom";
import { useJoinRoom } from "@/features/join-room/useJoinRoom";
import { clearRoomName } from "@/features/join-room/model/storedName";
import { routerPaths } from "@/shared/config/routerPaths";
import { RoomUnavailable, Status } from "../RoomNotices";
import { RoomContent } from "../RoomContent";

interface ActiveRoomProps {
  roomId: string;
  name: string;
}

export const ActiveRoom = ({ roomId, name }: ActiveRoomProps) => {
  const navigate = useNavigate();
  const join = useJoinRoom(roomId, name);

  const handleLeave = () => {
    clearRoomName(roomId);
    navigate(routerPaths.home);
  };

  if (join.status === "unavailable")
    return <RoomUnavailable reason={join.reason} />;

  if (join.status === "joining") return <Status text="Подключение..." />;

  return (
    <RoomContent
      roomId={roomId}
      userName={name}
      isInitiator={join.isInitiator}
      session={join.session}
      onLeave={handleLeave}
    />
  );
};
