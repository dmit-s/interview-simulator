import { useEffect, useState } from "react";
import * as Y from "yjs";
import {
  applyAwarenessUpdate,
  encodeAwarenessUpdate,
  removeAwarenessStates,
} from "y-protocols/awareness";
import { createYDoc } from "@/shared/crdt/createYDoc";
import {
  onAwarenessRequest,
  onAwarenessUpdate,
  onPeerJoined,
  onPeerLeft,
  onSyncUpdate,
  requestAwareness,
  requestSyncState,
  sendAwarenessUpdate,
  sendSyncUpdate,
} from "@/shared/api/socket";
import { getUserHue } from "./getUserHue";

const REMOTE_ORIGIN = "remote";

interface AwarenessChanges {
  added: number[];
  updated: number[];
  removed: number[];
}

export const useCodeSync = (
  roomId: string,
  session: number,
  userName: string,
) => {
  const [{ doc, text, awareness }] = useState(createYDoc);

  useEffect(() => {
    const onUpdate = (update: Uint8Array, origin: unknown) => {
      if (origin === REMOTE_ORIGIN) return;
      sendSyncUpdate(update);
    };
    doc.on("update", onUpdate);

    const unsubscribe = onSyncUpdate(({ update }) => {
      Y.applyUpdate(doc, new Uint8Array(update), REMOTE_ORIGIN);
    });

    return () => {
      doc.off("update", onUpdate);
      unsubscribe();
    };
  }, [roomId, doc]);

  useEffect(() => {
    const onChange = (
      { added, updated, removed }: AwarenessChanges,
      origin: unknown,
    ) => {
      if (origin === REMOTE_ORIGIN) return;
      const own = [...added, ...updated, ...removed].filter(
        (id) => id === doc.clientID,
      );
      if (own.length)
        sendAwarenessUpdate(encodeAwarenessUpdate(awareness, own));
    };
    awareness.on("update", onChange);

    const unsubUpdate = onAwarenessUpdate(({ update }) => {
      applyAwarenessUpdate(awareness, new Uint8Array(update), REMOTE_ORIGIN);
    });

    const unsubRequest = onAwarenessRequest(() => {
      sendAwarenessUpdate(encodeAwarenessUpdate(awareness, [doc.clientID]));
    });

    const dropRemoteStates = () => {
      const remote = [...awareness.getStates().keys()].filter(
        (id) => id !== doc.clientID,
      );
      removeAwarenessStates(awareness, remote, REMOTE_ORIGIN);
    };
    const unsubJoined = onPeerJoined(dropRemoteStates);
    const unsubLeft = onPeerLeft(dropRemoteStates);

    return () => {
      awareness.off("update", onChange);
      unsubUpdate();
      unsubRequest();
      unsubJoined();
      unsubLeft();
    };
  }, [doc, awareness]);

  useEffect(() => {
    awareness.setLocalStateField("user", {
      name: userName,
      hue: getUserHue(userName),
    });
  }, [awareness, userName]);

  useEffect(() => {
    requestSyncState(({ state }) => {
      if (state) Y.applyUpdate(doc, new Uint8Array(state), REMOTE_ORIGIN);
    });
    sendSyncUpdate(Y.encodeStateAsUpdate(doc));

    sendAwarenessUpdate(encodeAwarenessUpdate(awareness, [doc.clientID]));
    requestAwareness();
  }, [roomId, doc, awareness, session]);

  return { doc, text, awareness };
};
