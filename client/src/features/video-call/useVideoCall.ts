import { useLocalMedia, type MediaAvailability } from "@/shared/webrtc";
import { usePeerConnection } from "./usePeerConnection";

export const useVideoCall = (
  roomId: string,
  isInitiator: boolean,
  session: number,
  media: MediaAvailability,
) => {
  const local = useLocalMedia(media);
  const remote = usePeerConnection(
    roomId,
    isInitiator,
    session,
    local.localStream,
  );
  return { ...local, ...remote };
};
