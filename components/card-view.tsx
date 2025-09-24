import { EditIcon, Ellipsis, Eye, Link2, PenBox, Trash2 } from "lucide-react";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
} from "./ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NoteProps } from "./note";
import { getPreviewText, timeAgo } from "@/lib/utils";
import Masonry from "react-masonry-css";
import Link from "next/link";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";

type Props = {
  notes: NoteProps[];
};

const breakpointColumns = {
  default: 4,
  1024: 3,
  768: 2,
  480: 1,
};

const NoteCard = ({ note }: { note: any }) => {
  const preview = getPreviewText(note.content);

  return (
    <Card className="border-sidebar-border border-2 mb-4 break-inside-avoid h-fit group hover:bg-foreground hover:ring-background transition-all duration-300 ease-in-out transform hover:scale-[1.02] hover:shadow-lg rounded-xl hover:cursor-pointer gap-2">
      <CardHeader className="group-hover:text-background transition-colors duration-300">
        <div className="flex justify-between items-center">
          <CardTitle className="text-xl transition-colors duration-100 line-clamp-1">
            <Link href={`/note/${note.id}`} className="block w-fit">
              {note.title}
            </Link>
          </CardTitle>
          <div className="flex items-center gap-1">
            {" "}
            <Link
              href={`note/edit/${note.id}`}
              className="hidden group-hover:block"
            >
              {" "}
              <EditIcon size={18} />{" "}
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Ellipsis className="transition-transform duration-300" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Eye /> View
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <PenBox /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Trash2 /> Delete
                </DropdownMenuItem>
                {(note.status == "public" || note.status == "shared") && (
                  <DropdownMenuItem>
                    <Link2 /> Copy link
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>Change Status</DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuRadioGroup value={note.status}>
                        <DropdownMenuRadioItem value="private">
                          Private
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="public">
                          Public
                        </DropdownMenuRadioItem>
                        {/* <DropdownMenuSeparator /> */}
                        <DropdownMenuRadioItem value="shared">
                          Shared
                        </DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent className=" group-hover:text-background transition-colors duration-300 text-[10px]">
        <Link href={`/note/${note.id}`} className="block h-full">
          {preview}
        </Link>
      </CardContent>

      <CardFooter className="group-hover:text-background transition-colors duration-300 w-full justify-between">
        <HoverCard>
          {/* <div className="flex justify-between"> */}
          <HoverCardTrigger>{timeAgo(note.created_at)}</HoverCardTrigger>
          <span>{note.status}</span>
          {/* </div> */}
          <HoverCardContent className="text-sm min-w-fit text-nowrap">
            <div className="flex justify-between gap-x-6">
              <span>Creation Date:</span>
              <span>{note.created_at}</span>
            </div>
            <div className="flex justify-between">
              <span>Update Date:</span>
              <span>{note.updated_at}</span>
            </div>
          </HoverCardContent>
        </HoverCard>
      </CardFooter>
    </Card>
  );
};

export default ({ notes }: Props) => {
  return (
    <>
      <Masonry
        breakpointCols={breakpointColumns}
        className="flex w-auto gap-4"
        columnClassName="bg-clip-padding"
      >
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </Masonry>
    </>
  );
};
