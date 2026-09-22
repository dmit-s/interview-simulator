import { useEffect, useRef, useState } from "react";
import { getLocalStream } from "@/shared/webrtc/getLocalStream";
import { createPeerConnection } from "@/shared/webrtc/createPeerConnection";
import {
  sendOffer,
  sendAnswer,
  sendIceCandidate,
  onOffer,
  onAnswer,
  onIceCandidate,
} from "@/shared/api/socket";
import { initialCallState, type CallState } from "@/entities/call/model";

export const useVideoCall = (roomId: string, isInitiator: boolean) => {
  const [state, setState] = useState<CallState>(initialCallState);
  const pcRef = useRef<RTCPeerConnection | null>(null);

  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | null = null;

    const setup = async () => {
      const localStream = await getLocalStream();
      if (cancelled) return;

      stream = localStream;

      const pc = createPeerConnection({
        onIceCandidate: (candidate) => sendIceCandidate(roomId, candidate),
        onRemoteTrack: (remoteStream) => {
          setState((s) => ({ ...s, remoteStream, status: "connected" }));
        },
      });

      localStream
        .getTracks()
        .forEach((track) => pc.addTrack(track, localStream));
      pcRef.current = pc;

      setState((s) => ({ ...s, localStream, status: "connecting" }));

      if (isInitiator) {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        sendOffer(roomId, offer);
      }
    };

    const unsubOffer = onOffer(async ({ offer }) => {
      const pc = pcRef.current;
      if (!pc) return;
      await pc.setRemoteDescription(offer);
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      sendAnswer(roomId, answer);
    });

    const unsubAnswer = onAnswer(async ({ answer }) => {
      await pcRef.current?.setRemoteDescription(answer);
    });

    const unsubIce = onIceCandidate(async ({ candidate }) => {
      await pcRef.current?.addIceCandidate(candidate);
    });

    setup();

    return () => {
      cancelled = true;
      unsubOffer();
      unsubAnswer();
      unsubIce();
      pcRef.current?.close();
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [isInitiator, roomId]);

  const toggleMic = () => {
    state.localStream
      ?.getAudioTracks()
      .forEach((t) => (t.enabled = !t.enabled));
    setState((s) => ({ ...s, isMicOn: !s.isMicOn }));
  };

  const toggleCamera = () => {
    state.localStream
      ?.getVideoTracks()
      .forEach((t) => (t.enabled = !t.enabled));
    setState((s) => ({ ...s, isCameraOn: !s.isCameraOn }));
  };

  return { ...state, toggleMic, toggleCamera };
};
