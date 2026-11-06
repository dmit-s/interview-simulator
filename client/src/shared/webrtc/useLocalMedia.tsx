import { useEffect, useState } from "react";
import { getLocalStream } from "./getLocalStream";
import type { MediaAvailability } from "./types";

type TrackKind = "audio" | "video";

export const useLocalMedia = ({
  canUseCamera,
  canUseMic,
}: MediaAvailability) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);

  useEffect(() => {
    if (!canUseCamera && !canUseMic) return;

    let cancelled = false;
    let stream: MediaStream | null = null;

    getLocalStream({ video: canUseCamera, audio: canUseMic }).then(
      (acquired) => {
        if (cancelled) {
          acquired.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = acquired;
        setLocalStream(acquired);

        setIsMicOn(true);
        setIsCameraOn(true);
      },
    );

    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
      setLocalStream(null);
    };
  }, [canUseCamera, canUseMic]);

  const setEnabled = (kind: TrackKind, enabled: boolean) => {
    localStream
      ?.getTracks()
      .filter((t) => t.kind === kind)
      .forEach((t) => (t.enabled = enabled));
  };

  const toggleMic = () => {
    setEnabled("audio", !isMicOn);
    setIsMicOn(!isMicOn);
  };

  const toggleCamera = () => {
    setEnabled("video", !isCameraOn);
    setIsCameraOn(!isCameraOn);
  };

  return { localStream, isMicOn, isCameraOn, toggleMic, toggleCamera };
};
