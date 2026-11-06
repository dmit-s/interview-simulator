const ICE_SERVERS: RTCIceServer[] = [
  { urls: import.meta.env.VITE_STUN_URL || "stun:stun.l.google.com:19302" },
];

interface PeerConnectionHandlers {
  onIceCandidate: (candidate: RTCIceCandidate) => void;
  onRemoteTrack: (stream: MediaStream) => void;
}

export const createPeerConnection = (
  handlers: PeerConnectionHandlers,
): RTCPeerConnection => {
  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });

  pc.onicecandidate = (e) => {
    if (e.candidate) handlers.onIceCandidate(e.candidate);
  };

  pc.ontrack = (e) => {
    handlers.onRemoteTrack(e.streams[0]);
  };

  return pc;
};
