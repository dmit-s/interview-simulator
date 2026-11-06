export const routerPaths = {
  home: "/",
  room: (roomId?: string) => (roomId ? `/room/${roomId}` : "/room/:roomId"),
} as const;
