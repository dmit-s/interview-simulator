import { Link } from "react-router-dom";
import { routerPaths } from "@/shared/config/routerPaths";
import type { RoomUnavailableReason } from "@/shared/api/types";

const UNAVAILABLE_TEXT = {
  "not-found": "Комната не найдена или уже закрыта.",
  full: "Комната занята: в ней уже двое участников.",
};

interface RoomUnavailableProps {
  reason: RoomUnavailableReason;
}

interface StatusProps {
  text: string;
}

export const Status = ({ text }: StatusProps) => (
  <p className="mt-24 text-center">{text}</p>
);

export const RoomUnavailable = ({ reason }: RoomUnavailableProps) => (
  <div className="mt-24 flex flex-col items-center gap-4">
    <p>{UNAVAILABLE_TEXT[reason]}</p>
    <Link to={routerPaths.home} className="underline">
      На главную
    </Link>
  </div>
);
