import { useEffect, useRef } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import { useCodeSync } from "@/features/code-sync/useCodeSync";
import { useRemoteCursorStyles } from "@/features/code-sync/useRemoteCursorStyles";

interface EditorPanelProps {
  roomId: string;
  session: number;
  userName: string;
}

export const EditorPanel = ({
  roomId,
  session,
  userName,
}: EditorPanelProps) => {
  const { text, awareness } = useCodeSync(roomId, session, userName);
  useRemoteCursorStyles(awareness);
  const bindingRef = useRef<MonacoBinding | null>(null);

  const handleMount: OnMount = (editor) => {
    const model = editor.getModel();
    if (!model) return;

    bindingRef.current = new MonacoBinding(
      text,
      model,
      new Set([editor]),
      awareness,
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
