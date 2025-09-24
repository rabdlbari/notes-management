import { getNote } from "@/app/actions";
import { ViewEditor } from "@/components/dynamic-editor";

export default async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const { data, error } = await getNote(id);
  if (error) return <span>Not Found!</span>;
  return (
    <>
      <ViewEditor editable={false} initialContent={data[0].content} />
    </>
  );
};
