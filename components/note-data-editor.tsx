"use client";

import { Editor } from "./dynamic-editor";
import { EditorHeader } from "./editor-header";
import { useNoteEditor } from "./note-context";
import { useEffect } from "react";

export default () => {
  const { note } = useNoteEditor();
  return (
    <>
      <EditorHeader />
      <Editor editable />
    </>
  );
};
