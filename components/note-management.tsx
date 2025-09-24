"use client";

import { Filter, Grid2X2, List, LucideIcon } from "lucide-react";
import { NoteProps } from "./note";
import { Button } from "./ui/button";
import ListView from "./list-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import CardView from "./card-view";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";

export type ViewMode = "list" | "card";

type ViewButtonProps = {
  type: ViewMode;
  icon: LucideIcon;
  action: () => void;
};

type Props = {
  notes: NoteProps[];
};

const tabConfig = [
  { value: "recent", label: "Most Recent" },
  { value: "public", label: "Public" },
  { value: "shared", label: "Shared" },
  { value: "private", label: "Private" },
];

const getViewMode = (): ViewMode | null => {
  const mode = localStorage.getItem("viewMode");
  if (mode === "list" || mode === "card") {
    return mode;
  }
  return null;
};

function NoteManagement({ notes }: Props) {
  const [viewMode, setViewMode] = useState<ViewMode | undefined>(undefined);

  const viewModeButtons: ViewButtonProps[] = [
    {
      type: "list",
      icon: List,
      action: () => setViewModeOnBrowser("list"),
    },
    {
      type: "card",
      icon: Grid2X2,
      action: () => setViewModeOnBrowser("card"),
    },
  ];

  const setViewModeOnBrowser = (mode: ViewMode) => {
    localStorage.setItem("viewMode", mode);
    setViewMode(mode);
  };

  useEffect(() => {
    const mode = getViewMode();
    if (!mode) {
      setViewModeOnBrowser("card");
      return; // ✅ stop here to avoid setting null
    }
    setViewMode(mode);
  }, []);

  // if (viewMode == undefined) return null;
  return (
    <section className="w-full bg-accent p-1 rounded-xl min-h-[600px]">
      {/* <BoardView /> */}
      <Tabs defaultValue="recent">
        <div className="flex flex-row justify-between">
          <TabsList>
            {tabConfig.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="space-x-2">
            {viewModeButtons.map((btn, idx) => (
              <Button
                key={idx}
                variant={viewMode == btn.type ? "default" : "secondary"}
                onClick={btn.action}
              >
                <btn.icon size={18} />
              </Button>
            ))}
            <Button variant={"secondary"}>
              <Filter size={18} />
            </Button>
          </div>
        </div>

        {viewMode == undefined && <Skeleton className="w-full h-[520px]" />}

        {tabConfig.map((tab) => {
          const filtered =
            tab.value === "recent"
              ? notes
              : notes.filter((n) => n.status === tab.value);

          return (
            <TabsContent
              key={tab.value}
              value={tab.value}
              // className="bg-accent p-1 rounded-md"
            >
              {filtered.length == 0 && (
                <p className="text-center text-2xl font-medium my-4">
                  No {tab.label} Notes!
                </p>
              )}
              {viewMode === "list" && <ListView notes={filtered} />}

              {viewMode == "card" && <CardView notes={filtered} />}
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
}

export default NoteManagement;
