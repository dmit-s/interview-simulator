import { useEffect, useRef, useState } from "react";
import { createPeerConnection } from "@/shared/webrtc/createPeerConnection";
import {
  sendOffer,
  sendAnswer,
  sendIceCandidate,
  onOffer,
  onAnswer,
  onIceCandidate,
  onPeerJoined,
  onPeerLeft,
} from "@/shared/api/socket";
import { CallStatus, type CallStatusType } from "@/entities/call/model";

type Role = "caller" | "callee";

const STATUS_BY_STATE: Partial<Record<RTCPeerConnectionState, CallStatusType>> =
  {
    connecting: CallStatus.Connecting,
    connected: CallStatus.Connected,
    disconnected: CallStatus.Reconnecting,
    failed: CallStatus.Reconnecting,
  };

const attachTrack = (
  pc: RTCPeerConnection,
  track: MediaStreamTrack,
  stream: MediaStream,
) => {
  const sender = pc.getSenders().find((s) => s.track?.kind === track.kind);
  return sender ? sender.replaceTrack(track) : pc.addTrack(track, stream);
};

export const usePeerConnection = (
  roomId: string,
  isInitiator: boolean,
  session: number,
  localStream: MediaStream | null,
) => {
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [status, setStatus] = useState<CallStatusType>(
    isInitiator ? CallStatus.Connecting : CallStatus.Waiting,
  );

  useEffect(() => {
    localStreamRef.current = localStream;
    const pc = pcRef.current;
    if (!pc || !localStream) return;
    localStream.getTracks().forEach((t) => attachTrack(pc, t, localStream));
  }, [localStream]);

  useEffect(() => {
    let pc: RTCPeerConnection | null = null;
    let polite = false;
    let makingOffer = false;
    let ignoreOffer = false;
    const pendingCandidates: RTCIceCandidateInit[] = [];

    const closeCall = () => {
      pc?.close();
      pc = null;
      pcRef.current = null;
      pendingCandidates.length = 0;
    };

    const startCall = (role: Role) => {
      closeCall();
      setRemoteStream(null);
      setStatus(CallStatus.Connecting);
      polite = role === "callee";
      makingOffer = false;
      ignoreOffer = false;

      const peer = createPeerConnection({
        onIceCandidate: sendIceCandidate,
        onRemoteTrack: setRemoteStream,
      });
      pc = peer;
      pcRef.current = peer;

      peer.onnegotiationneeded = async () => {
        try {
          makingOffer = true;
          await peer.setLocalDescription();
          if (pc !== peer) return;
          sendOffer(peer.localDescription!);
        } catch (err) {
          if (pc === peer) console.error(err);
        } finally {
          if (pc === peer) makingOffer = false;
        }
      };

      peer.onconnectionstatechange = () => {
        const next = STATUS_BY_STATE[peer.connectionState];
        if (next) setStatus(next);
        if (peer.connectionState === "failed") peer.restartIce();
      };

      if (role === "caller") {
        peer.addTransceiver("audio", { direction: "recvonly" });
        peer.addTransceiver("video", { direction: "recvonly" });
      }

      const local = localStreamRef.current;
      local?.getTracks().forEach((t) => attachTrack(peer, t, local));

      return peer;
    };

    const addCandidate = (candidate: RTCIceCandidateInit) => {
      pc?.addIceCandidate(candidate).catch((err) => {
        if (!ignoreOffer) console.error(err);
      });
    };

    const flushCandidates = () => {
      pendingCandidates.splice(0).forEach(addCandidate);
    };

    const unsubOffer = onOffer(async ({ offer }) => {
      const peer = pc ?? startCall("callee");

      const collision = makingOffer || peer.signalingState !== "stable";
      ignoreOffer = !polite && collision;
      if (ignoreOffer) return;

      await peer.setRemoteDescription(offer);
      if (pc !== peer) return;
      flushCandidates();
      await peer.setLocalDescription();
      sendAnswer(peer.localDescription!);
    });

    const unsubAnswer = onAnswer(async ({ answer }) => {
      const peer = pc;
      if (!peer || peer.signalingState !== "have-local-offer") return;
      await peer.setRemoteDescription(answer);
      flushCandidates();
    });

    const unsubIce = onIceCandidate(({ candidate }) => {
      if (pc?.remoteDescription) addCandidate(candidate);
      else pendingCandidates.push(candidate);
    });

    const unsubJoined = onPeerJoined(() => startCall("callee"));

    const unsubLeft = onPeerLeft(() => {
      closeCall();
      setRemoteStream(null);
      setStatus(CallStatus.Waiting);
    });

    if (isInitiator) startCall("caller");

    return () => {
      unsubOffer();
      unsubAnswer();
      unsubIce();
      unsubJoined();
      unsubLeft();
      closeCall();
      setRemoteStream(null);
      setStatus(CallStatus.Waiting);
    };
  }, [roomId, isInitiator, session]);

  return { remoteStream, status };
};
