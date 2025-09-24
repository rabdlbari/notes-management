import { NoteEditorProvider } from "@/components/note-context";
import NoteDataEditor from "@/components/note-data-editor";

export default async () => {
  return (
    <NoteEditorProvider>
      <NoteDataEditor />
    </NoteEditorProvider>
  );
};
