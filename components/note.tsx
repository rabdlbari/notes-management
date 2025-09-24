"use client";

import { PenIcon, TrashIcon } from "lucide-react";
import { Badge } from "./ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Checkbox } from "./ui/checkbox";

export type NoteProps = {
  id: number;
  title: string;
  content: string;
  creation_date: Date | string;
  update_date?: Date | string;
  status: "public" | "private" | "shared";
};

const Note = ({ note }: { note: NoteProps }) => {
  return (
    <Card className="p-4 drop-shadow-xl hover:scale-105 min-w-55 w-75 h-50">
      <div className="flex justify-between items-center gap-4">
        <div className="flex gap-2">
          <CardTitle>{note.title}</CardTitle>
        </div>
        <div className="flex gap-1">
          <Badge>{note.status}</Badge>
        </div>
      </div>
      <CardDescription className="line-clamp-4 h-25">
        {note.content}
      </CardDescription>
      <CardFooter className="text-nowrap text-[12px] text-muted-foreground text-end justify-end p-0 font-semibold">
        Created at {note.creation_date as string}
      </CardFooter>
    </Card>
  );
};

export default Note;
