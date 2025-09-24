import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { getPreviewText, timeAgo } from "@/lib/utils";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";

type Props = {
  notes?: any[];
};

export default ({ notes }: Props) => {
  return (
    <>
      <Table>
        <TableHeader className="bg-muted z-0">
          <TableRow className="text-[1rem]">
            {/* <TableHead>
              <Checkbox />
            </TableHead> */}
            <TableHead>
              <Checkbox /> Title
            </TableHead>
            {/* <TableHead>Content</TableHead> */}
            <TableHead>Last Modified</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {notes?.map((note) => {
            const preview = getPreviewText(note.content);
            return (
              <TableRow key={note.id}>
                {/* <TableCell>
                <Checkbox />
              </TableCell> */}
                <TableCell className="max-w-min w-[75ch]">
                  <div className="space-x-1">
                    <Checkbox />
                    <Link href={`/note/${note.id}`} className="text-xl">
                      {note.title}
                    </Link>
                  </div>
                  <div className="line-clamp-2 text-wrap text-muted-foreground px-6 py-1">
                    <Link href={`/note/${note.id}`}>{preview}</Link>
                  </div>
                </TableCell>
                {/* <TableCell className="max-w-[30ch] truncate">
                {note.content}
              </TableCell> */}
                <TableCell>
                  <HoverCard>
                    <HoverCardTrigger>
                      {timeAgo(note.created_at)}
                    </HoverCardTrigger>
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
                </TableCell>
                <TableCell>
                  <Badge>{note.status}</Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
};
