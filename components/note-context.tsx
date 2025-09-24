"use client";

import { createContext, useContext, useState } from "react";

export type NoteEditorProps = {
  id: string | null;
  title: string | "";
  content: any;
  status: "private" | "shared" | "public";
};

type NoteEditorContextType = {
  note: NoteEditorProps;
  setNote: React.Dispatch<React.SetStateAction<NoteEditorProps>>;
};

const NoteContext = createContext<NoteEditorContextType | undefined>(undefined);

export function NoteEditorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [note, setNote] = useState<NoteEditorProps>({
    id: null,
    title: "Untitled (Click to Edit)",
    content: [],
    status: "private",
  });

  return (
    <NoteContext.Provider value={{ note, setNote }}>
      {children}
    </NoteContext.Provider>
  );
}

export function useNoteEditor() {
  const ctx = useContext(NoteContext);
  if (!ctx) throw new Error("useNote must be used inside NoteProvider");
  return ctx;
}
