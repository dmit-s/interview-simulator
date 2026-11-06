import { useVideoCall } from "@/features/video-call/useVideoCall";
import { VideoPlayer } from "./VideoPlayer";
import { Button } from "@/shared/ui/button";
import { Mic, MicOff, Video, VideoOff } from "lucide-react";
import { useMediaCapabilities } from "@/shared/webrtc";
import { CALL_STATUS_PROPS } from "@/entities/call/model";
import { Badge } from "@/shared/ui/badge";

interface VideoPanelProps {
  roomId: string;
  isInitiator: boolean;
  session: number;
}

export const VideoPanel = ({
  roomId,
  isInitiator,
  session,
}: VideoPanelProps) => {
  const caps = useMediaCapabilities();

  const {
    localStream,
    remoteStream,
    status,
    isMicOn,
    isCameraOn,
    toggleMic,
    toggleCamera,
  } = useVideoCall(roomId, isInitiator, session, caps);

  return (
    <div className="flex flex-col px-4 py-2">
      <Badge className={CALL_STATUS_PROPS[status].className}>
        {CALL_STATUS_PROPS[status].label}
      </Badge>

      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-3">
          <VideoPlayer stream={localStream} muted />
          <VideoPlayer stream={remoteStream} />
        </div>

        <div className="flex gap-2 border px-2 py-1 rounded-2xl">
          <Button
            className="cursor-pointer"
            onClick={toggleMic}
            variant="ghost"
            disabled={!caps.canUseMic}
          >
            {isMicOn ? <Mic /> : <MicOff />}
          </Button>
          <Button
            className="cursor-pointer"
            onClick={toggleCamera}
            variant="ghost"
            disabled={!caps.canUseCamera}
          >
            {isCameraOn ? <Video /> : <VideoOff />}
          </Button>
        </div>
      </div>
    </div>
  );
};
