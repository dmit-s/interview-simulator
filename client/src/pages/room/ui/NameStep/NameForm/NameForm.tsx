import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/button";

interface NameFormProps {
  initialName?: string;
  submitLabel: string;
  onSubmit: (name: string) => void;
}

export const NameForm = ({
  initialName = "",
  submitLabel,
  onSubmit,
}: NameFormProps) => {
  const [name, setName] = useState(initialName);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed) onSubmit(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-72 flex-col gap-3">
      <input
        className="rounded-md border px-3 py-2"
        onChange={(e) => setName(e.target.value)}
        value={name}
        placeholder="Ваш никнейм"
        maxLength={20}
        autoFocus
      />
      <Button type="submit" disabled={!name.trim()}>
        {submitLabel}
      </Button>
    </form>
  );
};
