import * as Y from "yjs";
import { Awareness } from "y-protocols/awareness";

export function createYDoc() {
  const doc = new Y.Doc();
  const text = doc.getText("code");
  const awareness = new Awareness(doc);
  return { doc, text, awareness };
}
