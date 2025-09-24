"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dot } from "lucide-react";
import { NoteInputTitle } from "./note-title-input";
import { useNoteEditor } from "./note-context";
import { Button } from "./ui/button";
import { supabase } from "@/utils/supabase/client";

export function EditorHeader() {
  const {
    note: { title, content, status },
    setNote,
  } = useNoteEditor();
  const updateStatus = (stts: "private" | "public" | "shared") => {
    setNote((prev) => ({ ...prev, status: stts }));
  };

  const saveNoteToDB = async () => {
    const { data, error } = await supabase
      .from("notes")
      .insert({ title, content, status })
      .select();
    if (error) {
      throw new Error(`${error}`);
    }
    console.log(data);
  };

  return (
    <>
      <header className="w-full flex justify-between gap-x-4 border-b-1 border-muted px-4 pb-2">
        <NoteInputTitle />
        <Select defaultValue={status} onValueChange={updateStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="private">
              <Dot className="text-red-400" strokeWidth={10} />
              Private
            </SelectItem>
            <SelectItem value="public">
              <Dot className="text-yellow-400" strokeWidth={10} />
              Public
            </SelectItem>
            <SelectItem value="shared">
              <Dot className="text-green-400" strokeWidth={10} />
              Shared
            </SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={saveNoteToDB}>Save</Button>
      </header>
    </>
  );
}
