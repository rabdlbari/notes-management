import { getNote } from "@/app/actions";
import { Editor } from "@/components/dynamic-editor";
import { NoteEditorProvider } from "@/components/note-context";

export default async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const { data, error } = await getNote(id);
  if (error) return <span>Error Accured: {`${error}`}</span>;
  return (
    <NoteEditorProvider>
      <Editor editable initialContent={data[0].content} />
    </NoteEditorProvider>
  );
};
