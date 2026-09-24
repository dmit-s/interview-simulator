import { useState, type SubmitEvent } from "react";
import { useChat } from "@/features/chat/useChat";

interface ChatPanelProps {
  roomId: string;
  sender: string;
}

export const ChatPanel = ({ roomId, sender }: ChatPanelProps) => {
  const { messages, sendMessage } = useChat(roomId, sender);
  const [text, setText] = useState("");

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    sendMessage(text);
    setText("");
  };

  return (
    <div className="flex flex-col">
      <div style={{ height: 200, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.sender}:</b> {m.text}
          </p>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Отправить</button>
      </form>
    </div>
  );
};
