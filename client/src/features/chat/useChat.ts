import { useEffect, useState } from "react";
import {
  sendChatMessage,
  onChatMessage,
  requestChatHistory,
} from "@/shared/api/socket";
import type { ChatMessage } from "@/shared/api/types";

// если ответ на отправку и рассылка принесут одно сообщение дважды
const append = (list: ChatMessage[], message: ChatMessage) =>
  list.some((m) => m.id === message.id) ? list : [...list, message];

export const useChat = (session: number) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(
    () =>
      onChatMessage((message) => setMessages((prev) => append(prev, message))),
    [],
  );

  useEffect(() => {
    let cancelled = false;

    requestChatHistory(({ messages }) => {
      if (!cancelled) setMessages(messages);
    });

    return () => {
      cancelled = true;
    };
  }, [session]);

  const sendMessage = (text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    sendChatMessage(trimmedText, (message) => {
      if (message) setMessages((prev) => append(prev, message));
    });
  };

  return { messages, sendMessage };
};
