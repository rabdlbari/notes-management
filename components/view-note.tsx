"use client";

const content = [
  {
    type: "paragraph",
    content: "Welcome to this demo!",
  },
  {
    type: "paragraph",
    content: "Press the '/' key to open the Slash Menu",
  },
  {
    type: "paragraph",
    content: "Notice the new 'Insert Hello World' item - try it out!",
  },
  {
    type: "paragraph",
  },
] as unknown as Block[];

import { BlockNoteView } from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";
import "@blocknote/mantine/style.css";
import { Editor } from "./dynamic-editor";
import { Block } from "@blocknote/core";

export default () => {
  return (
    <div>
      <Editor editable={false} initialContent={content} />
    </div>
  );
};
