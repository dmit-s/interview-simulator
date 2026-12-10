## Features

- **Link-based rooms without authentication:** Create a session and join via link using a participant name, with no database or cross-session persistence
- **Collaborative code editor:** Monaco Editor synchronized via CRDT (`Yjs`, `y-monaco`, `y-protocols`) with live cursors and selections for the other participant
- **1-on-1 video call:** Native WebRTC (`RTCPeerConnection`) with camera and microphone toggles and STUN/TURN support
- **Real-time chat:** WebSocket (`Socket.IO`) messaging with client-side Markdown rendering and system notifications for join/leave events
- **Presence status & resilience:** Live status indicator for the other participant (`connected` / `reconnecting` / `disconnected`), automatic reconnect, and editor state preservation[cite: 1]

## Getting Started Locally

### 1. Backend (`server`)

```bash
cd server
npm install
npm run start:dev
```

Useful server scripts:
- `npm run build` — Build the project
- `npm run lint` — Run linter via Oxlint

### 2. Frontend (`client`)

```bash
cd client
npm install
npm run dev
```

Useful client scripts:
- `npm run build` — Type-check (`tsc -b`) and build for production (`vite build`)
- `npm run lint` — Run ESLint
- `npm run preview` — Preview the production build locally
