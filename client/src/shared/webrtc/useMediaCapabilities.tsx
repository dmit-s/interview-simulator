import { useEffect, useState } from "react";
import type { MediaPermissionState } from "./types";

type DeviceKind = "camera" | "microphone";
const INPUT_KIND = { camera: "videoinput", microphone: "audioinput" } as const;

const useDeviceAvailability = (kind: DeviceKind) => {
  const [hasDevice, setHasDevice] = useState(true);
  const [permission, setPermission] = useState<MediaPermissionState>("unknown");

  useEffect(() => {
    let cancelled = false;
    let status: PermissionStatus;

    const checkDevices = async () => {
      const devices = await navigator.mediaDevices.enumerateDevices();
      if (!cancelled) {
        setHasDevice(devices.some((d) => d.kind === INPUT_KIND[kind]));
      }
    };

    const syncPermission = () => {
      if (status) setPermission(status.state);
    };

    checkDevices();
    navigator.permissions
      .query({ name: kind })
      .then((result) => {
        if (cancelled) return;
        status = result;
        syncPermission();
        result.addEventListener("change", syncPermission);
      })
      .catch(() => {
        if (!cancelled) {
          setPermission("unknown");
        }
      });

    navigator.mediaDevices.addEventListener("devicechange", checkDevices);

    return () => {
      cancelled = true;
      status?.removeEventListener("change", syncPermission);
      navigator.mediaDevices.removeEventListener("devicechange", checkDevices);
    };
  }, [kind]);

  return {
    hasDevice,
    permission,
    canUse: hasDevice && permission !== "denied",
  };
};

export const useMediaCapabilities = () => {
  const camera = useDeviceAvailability("camera");
  const mic = useDeviceAvailability("microphone");

  return {
    canUseCamera: camera.canUse,
    canUseMic: mic.canUse,
    hasCamera: camera.hasDevice,
    hasMic: mic.hasDevice,
    cameraPermission: camera.permission,
    micPermission: mic.permission,
  };
};
