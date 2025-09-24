import NoteManagement from "@/components/note-management";
import { getAllUserNotes } from "../actions";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

// export const notes: Array<NoteProps> = [
//   {
//     id: 0,
//     title: "My First Note",
//     content: `This is my first note. Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.

// The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.`,
//     creation_date: "2025/09/10 10:00:00",
//     status: "public",
//   },
//   {
//     id: 1,
//     title: "My Second Note",
//     content: "This is my second note.",
//     creation_date: "2025/01/14 10:48:00",
//     status: "private",
//   },
//   {
//     id: 2,
//     title: "My Third Note",
//     content:
//       "This is my third note. siefybbsiuf esuif sfusbdf isf sdiufsd foisf sodfisdf soidfsd fosidfs foierg soidfgalkjgaoifg aoidga doifasdf aldsiova falsiod aldsiofas dfladsiofamds fsaidahfsdn fedfha;sdoif aoidsfns fsodifa dfiu",
//     creation_date: "1999/08/04 12:00:00",
//     status: "shared",
//   },
//   {
//     id: 3,
//     title: "My First Note",
//     content: `This is my first note. Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.

// The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.`,
//     creation_date: "2025/09/10 10:00:00",
//     status: "shared",
//   },
//   {
//     id: 4,
//     title: "My Second Note",
//     content: "This is my second note.",
//     creation_date: "2025/01/14 10:48:00",
//     status: "public",
//   },
//   {
//     id: 5,
//     title: "My Third Note",
//     content:
//       "This is my third note. siefybbsiuf esuif sfusbdf isf sdiufsd foisf sodfisdf soidfsd fosidfs foierg soidfgalkjgaoifg aoidga doifasdf aldsiova falsiod aldsiofas dfladsiofamds fsaidahfsdn fedfha;sdoif aoidsfns fsodifa dfiu",
//     creation_date: "1999/08/04 12:00:00",
//     status: "public",
//   },
//   {
//     id: 6,
//     title: "My Second Note",
//     content: "This is my second note.",
//     creation_date: "2025/01/14 10:48:00",
//     status: "private",
//   },
//   {
//     id: 7,
//     title: "My Third Note",
//     content:
//       "This is my third note. siefybbsiuf esuif sfusbdf isf sdiufsd foisf sodfisdf soidfsd fosidfs foierg soidfgalkjgaoifg aoidga doifasdf aldsiova falsiod aldsiofas dfladsiofamds fsaidahfsdn fedfha;sdoif aoidsfns fsodifa dfiu",
//     creation_date: "1999/08/04 12:00:00",
//     status: "private",
//   },
//   {
//     id: 8,
//     title: "My Second Note",
//     content: "This is my second note.",
//     creation_date: "2025/01/14 10:48:00",
//     status: "shared",
//   },
//   {
//     id: 9,
//     title: "My Third Note",
//     content:
//       "This is my third note. siefybbsiuf esuif sfusbdf isf sdiufsd foisf sodfisdf soidfsd fosidfs foierg soidfgalkjgaoifg aoidga doifasdf aldsiova falsiod aldsiofas dfladsiofamds fsaidahfsdn fedfha;sdoif aoidsfns fsodifa dfiu",
//     creation_date: "1999/08/04 12:00:00",
//     status: "private",
//   },
//   {
//     id: 10,
//     title: "My Third Note",
//     content:
//       "This is my third note. siefybbsiuf esuif sfusbdf isf sdiufsd foisf sodfisdf soidfsd fosidfs foierg soidfgalkjgaoifg aoidga doifasdf aldsiova falsiod aldsiofas dfladsiofamds fsaidahfsdn fedfha;sdoif aoidsfns fsodifa dfiu",
//     creation_date: "1999/08/04 12:00:00",
//     status: "private",
//   },
// ];
export default async function Page() {
  const { data, error } = await getAllUserNotes();
  if (error) return <p>Error Accured: {`${error}`}</p>;
  const notes = data;
  return (
    <>
      <div className="flex flex-col px-4 gap-y-2">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-semibold">My Workspace:</span>
          <Link href="new">
            <Button>
              <Plus size={14} /> New
            </Button>
          </Link>
        </div>
        <NoteManagement notes={notes} />
      </div>
    </>
  );
}
