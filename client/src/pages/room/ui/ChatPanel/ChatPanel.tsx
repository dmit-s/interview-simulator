import { useEffect, useRef } from "react";
import { MessageForm } from "./MessageForm";
import { useChat } from "@/features/chat/useChat";
import { MessageText } from "./MessageText";
import { useSocketConnected } from "@/shared/api/useSocketConnected";

interface ChatPanelProps {
  session: number;
}

export const ChatPanel = ({ session }: ChatPanelProps) => {
  const messagesRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage } = useChat(session);

  const connected = useSocketConnected();

  useEffect(() => {
    const container = messagesRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full border-l-2">
      <div
        ref={messagesRef}
        className="flex flex-col gap-2 h-full overflow-auto p-4"
      >
        {messages.map((m) =>
          m.system ? (
            <div
              key={m.id}
              className="text-center text-xs text-muted-foreground"
            >
              <MessageText text={m.text} />
            </div>
          ) : (
            <div key={m.id}>
              <b>{m.sender}:</b> <MessageText text={m.text} />
            </div>
          ),
        )}
      </div>
      <MessageForm onSubmit={sendMessage} connected={connected} />
    </div>
  );
};
