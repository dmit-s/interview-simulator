export type MediaPermissionState = "granted" | "denied" | "prompt" | "unknown";

export interface MediaCapabilities {
  hasCamera: boolean;
  hasMic: boolean;
  cameraPermission: MediaPermissionState;
  micPermission: MediaPermissionState;
  canUseCamera: boolean;
  canUseMic: boolean;
}

export type MediaAvailability = Pick<
  MediaCapabilities,
  "canUseCamera" | "canUseMic"
>;
