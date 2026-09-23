import { useEffect, useState } from "react";
import { sendChatMessage, onChatMessage } from "@/shared/api/socket";
import type { ChatMessage } from "@/entities/call/model";

export const useChat = (roomId: string, sender: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const unsubscribe = onChatMessage((message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      unsubscribe();
    };
  }, [roomId]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    sendChatMessage(roomId, text, sender, (message) => {
      setMessages((prev) => [...prev, message]);
    });
  };

  return { messages, sendMessage };
};
