const KEY = "pair-session:name";

export const getStoredName = () => {
  const storedName = localStorage.getItem(KEY) ?? "";

  return storedName;
};

export const saveName = (name: string) => {
  localStorage.setItem(KEY, name);
};

const CLIENT_ID_KEY = "pair-session:client-id";
const roomKey = (roomId: string) => `pair-session:room:${roomId}`;

export const getClientId = () => {
  let id = sessionStorage.getItem(CLIENT_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(CLIENT_ID_KEY, id);
  }
  return id;
};

export const getRoomName = (roomId: string) =>
  sessionStorage.getItem(roomKey(roomId));

export const saveRoomName = (roomId: string, name: string) =>
  sessionStorage.setItem(roomKey(roomId), name);

export const clearRoomName = (roomId: string) =>
  sessionStorage.removeItem(roomKey(roomId));
