import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/shared/ui/button";

const COPY_TIMEOUT = 1500;

export const InviteLink = () => {
  const [copied, setCopied] = useState(false);
  const link = window.location.href;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), COPY_TIMEOUT);
  };

  return (
    <div className="flex items-center gap-2 w-full">
      <input
        readOnly
        value={link}
        className="flex-1 rounded-md border px-2 py-1.5 text-sm"
      />
      <Button onClick={handleCopy} variant="outline" size="icon-sm">
        {copied ? <Check /> : <Copy />}
      </Button>
    </div>
  );
};
