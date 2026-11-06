import { useEffect, useRef } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import { useCodeSync } from "@/features/code-sync/useCodeSync";

interface EditorPanelProps {
  roomId: string;
  session: number;
}

export const EditorPanel = ({ roomId, session }: EditorPanelProps) => {
  const { text } = useCodeSync(roomId, session);
  const bindingRef = useRef<MonacoBinding | null>(null);

  const handleMount: OnMount = (editor) => {
    const model = editor.getModel();
    if (!model) return;

    bindingRef.current = new MonacoBinding(
      text,
      model,
      new Set([editor]),
      null,
    );
  };

  useEffect(() => () => bindingRef.current?.destroy(), []);

  return (
    <Editor
      defaultLanguage="javascript"
      onMount={handleMount}
      options={{ minimap: { enabled: false } }}
    />
  );
};
