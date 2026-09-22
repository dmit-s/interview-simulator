import { useEffect, useRef } from "react";
import { useVideoCall } from "@/features/video-call/useVideoCall";

interface VideoPanelProps {
  roomId: string;
  isInitiator: boolean;
}

export const VideoPanel = ({ roomId, isInitiator }: VideoPanelProps) => {
  const {
    localStream,
    remoteStream,
    status,
    isMicOn,
    isCameraOn,
    toggleMic,
    toggleCamera,
  } = useVideoCall(roomId, isInitiator);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  return (
    <div>
      <p>Статус: {status}</p>
      <video ref={remoteVideoRef} autoPlay playsInline style={{ width: 480 }} />
      <video
        ref={localVideoRef}
        autoPlay
        playsInline
        muted
        style={{ width: 160 }}
      />
      <button onClick={toggleMic}>
        {isMicOn ? "Выкл. микрофон" : "Вкл. микрофон"}
      </button>
      <button onClick={toggleCamera}>
        {isCameraOn ? "Выкл. камеру" : "Вкл. камеру"}
      </button>
    </div>
  );
};
