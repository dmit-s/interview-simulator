import { useState } from "react";
import { useParams } from "react-router-dom";
import { ActiveRoom } from "./ActiveRoom";
import { NameStep } from "./NameStep";
import {
  getRoomName,
  saveName,
  saveRoomName,
} from "@/features/join-room/model/storedName";

export const RoomPage = () => {
  const { roomId = "" } = useParams();
  const [name, setName] = useState(() => getRoomName(roomId));

  const handleSubmitName = (value: string) => {
    saveName(value);
    saveRoomName(roomId, value);
    setName(value);
  };

  return name ? (
    <ActiveRoom roomId={roomId} name={name} />
  ) : (
    <NameStep roomId={roomId} onSubmit={handleSubmitName} />
  );
};
