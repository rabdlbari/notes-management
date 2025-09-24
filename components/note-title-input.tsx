"use client";

import { useNoteEditor } from "./note-context";

export const NoteInputTitle = () => {
  const {
    note: { title },
    setNote,
  } = useNoteEditor();

  return (
    <>
      <input
        className="w-full text-xl font-medium focus:border-none border-none focus:outline-none p-0 rounded-md"
        placeholder="Enter the title..."
        value={title} // controlled
        onChange={(e) => {
          setNote((prev) => ({ ...prev, title: e.target.value }));
          // use e.target
        }}
      />
    </>
  );
};
