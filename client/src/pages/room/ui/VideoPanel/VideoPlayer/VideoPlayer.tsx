import { VideoOff } from "lucide-react";
import { useEffect, useRef } from "react";

interface VideoPlayerProps {
  stream: MediaStream | null;
  muted?: boolean;
}

export const VideoPlayer = ({ stream, muted }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = stream;
  }, [stream]);

  const hasVideo = !!stream?.getVideoTracks().length;

  return (
    <div className="relative flex items-center justify-center bg-gray-300 rounded-2xl p-2 w-40 h-40">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={muted}
        className={
          hasVideo ? "size-full object-cover" : "invisible absolute size-0"
        }
      />
      {!hasVideo && <VideoOff className="text-muted" />}
    </div>
  );
};
