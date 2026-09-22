export const getLocalStream = async (): Promise<MediaStream> => {
  return navigator.mediaDevices.getUserMedia({ video: true, audio: true });
};
