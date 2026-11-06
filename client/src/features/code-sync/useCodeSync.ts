import { useEffect, useState } from "react";
import * as Y from "yjs";
import { createYDoc } from "@/shared/crdt/createYDoc";
import {
  requestSyncState,
  sendSyncUpdate,
  onSyncUpdate,
} from "@/shared/api/socket";

const REMOTE_ORIGIN = "remote";

export const useCodeSync = (roomId: string, session: number) => {
  const [{ doc, text }] = useState(() => createYDoc());

  useEffect(() => {
    const onUpdate = (update: Uint8Array, origin: unknown) => {
      if (origin === REMOTE_ORIGIN) return;
      sendSyncUpdate(update);
    };
    doc.on("update", onUpdate);

    const unsubUpdate = onSyncUpdate(({ update }) => {
      Y.applyUpdate(doc, new Uint8Array(update), REMOTE_ORIGIN);
    });

    return () => {
      doc.off("update", onUpdate);
      unsubUpdate();
    };
  }, [doc, roomId]);

  // при каждом входе обмениваемся состоянием в обе стороны
  useEffect(() => {
    requestSyncState(({ state }) => {
      if (state) Y.applyUpdate(doc, new Uint8Array(state), REMOTE_ORIGIN);
    });
    // правки вне сети уходят на сервер и собеседнику
    sendSyncUpdate(Y.encodeStateAsUpdate(doc));
  }, [roomId, doc, session]);

  return { doc, text };
};
