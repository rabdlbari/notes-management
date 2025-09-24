"use client";
import { Content, useCurrentEditor } from "@tiptap/react";
import "./editor.css";

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

export const ContentEditor = ({
  content,
}: {
  content?: Content | undefined;
}) => {
  const { editor } = useCurrentEditor();

  return (
    <>
      <SimpleEditor editor={editor} />
    </>
  );
};
