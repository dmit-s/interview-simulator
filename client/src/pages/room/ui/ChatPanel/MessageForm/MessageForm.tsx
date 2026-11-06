import { Textarea } from "@/shared/ui/textarea";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Send } from "lucide-react";

interface MessageFormProps {
  onSubmit: (message: string) => void;
  connected: boolean;
}

export const MessageForm = ({ onSubmit, connected }: MessageFormProps) => {
  const formRef = useRef<HTMLFormElement>(null);

  const [text, setText] = useState("");

  const message = text.trim();
  const canSend = connected && message.length > 0;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSend) return;

    onSubmit(message);
    setText("");
  };

  const handleEnter = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="p-2 bg-gray-200">
      <div className="flex items-center max-h-20 overflow-auto">
        <Textarea
          className="flex-1 min-h-max max-h-none p-0 break-all shadow-none border-0 resize-none focus-visible:ring-0"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleEnter}
        />
        <Button
          className="sticky top-12 rounded-2xl bg-muted-foreground scroll-fade-none"
          type="submit"
          size="icon-sm"
          disabled={!canSend}
        >
          <Send />
        </Button>
      </div>
    </form>
  );
};
