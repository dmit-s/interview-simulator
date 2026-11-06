export type { ChatMessage } from "@/shared/api/types";

export const CallStatus = {
  Waiting: "waiting",
  Connecting: "connecting",
  Connected: "connected",
  Reconnecting: "reconnecting",
} as const;

export const CALL_STATUS_PROPS = {
  [CallStatus.Waiting]: {
    label: "Ожидаем собеседника...",
    className: "bg-blue-100 text-blue-500",
  },
  [CallStatus.Connecting]: {
    label: "Соединяем...",
    className: "bg-yellow-100 text-yellow-500",
  },
  [CallStatus.Connected]: {
    label: "На связи",
    className: "bg-green-100 text-green-500",
  },
  [CallStatus.Reconnecting]: {
    label: "Связь потеряна, переподключаемся...",
    className: "bg-red-100 text-red-500",
  },
};

export type CallStatusType = (typeof CallStatus)[keyof typeof CallStatus];
