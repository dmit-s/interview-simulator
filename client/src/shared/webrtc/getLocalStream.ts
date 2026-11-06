export const getLocalStream = async (
  constraints?: MediaStreamConstraints,
): Promise<MediaStream> => {
  return navigator.mediaDevices.getUserMedia(constraints);
};
