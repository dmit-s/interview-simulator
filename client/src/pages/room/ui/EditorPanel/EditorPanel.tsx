import { useRef } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import { useCodeSync } from "@/features/code-sync/useCodeSync";

interface EditorPanelProps {
  roomId: string;
}

export const EditorPanel = ({ roomId }: EditorPanelProps) => {
  const { text } = useCodeSync(roomId);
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

  return (
    <Editor
      width={"100%"}
      defaultLanguage="javascript"
      onMount={handleMount}
      options={{ minimap: { enabled: false } }}
    />
  );
};
