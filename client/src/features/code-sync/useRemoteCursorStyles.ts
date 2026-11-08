import { useEffect } from "react";
import type { Awareness } from "y-protocols/awareness";

interface RemoteUser {
  name?: unknown;
  hue?: unknown;
}

const safeHue = (value: unknown) => {
  const hue = Number(value);
  return Number.isFinite(hue) ? ((hue % 360) + 360) % 360 : 0;
};

export const useRemoteCursorStyles = (awareness: Awareness) => {
  useEffect(() => {
    const style = document.createElement("style");
    document.head.appendChild(style);

    const render = () => {
      const rules: string[] = [];

      awareness.getStates().forEach((state, clientId) => {
        const user = state.user as RemoteUser | undefined;
        if (clientId === awareness.clientID || !user) return;

        const hue = safeHue(user.hue);
        const label = JSON.stringify(String(user.name ?? "").slice(0, 20));

        rules.push(`
          .yRemoteSelection-${clientId} {
            background: hsl(${hue} 80% 50% / 0.25);
          }
          .yRemoteSelectionHead-${clientId} {
            position: absolute;
            box-sizing: border-box;
            height: 100%;
            border-left: 2px solid hsl(${hue} 80% 45%);
          }
          .yRemoteSelectionHead-${clientId}::after {
            content: ${label};
            position: absolute;
            top: -1.4em;
            left: -2px;
            padding: 0 4px;
            font-size: 11px;
            line-height: 1.4em;
            white-space: nowrap;
            color: #fff;
            background: hsl(${hue} 80% 45%);
            border-radius: 3px 3px 3px 0;
            pointer-events: none;
          }
        `);
      });

      const css = rules.join("\n");
      if (style.textContent !== css) style.textContent = css;
    };

    render();
    awareness.on("change", render);

    return () => {
      awareness.off("change", render);
      style.remove();
    };
  }, [awareness]);
};
