import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";

interface MessageTextProps {
  text: string;
}

export const MessageText = ({ text }: MessageTextProps) => (
  <Markdown remarkPlugins={[remarkBreaks]} disallowedElements={["img"]}>
    {text}
  </Markdown>
);
