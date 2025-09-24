"use client";
import { CreditCardIcon, List, LucideIcon, Table } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";

export type ViewMode = "List" | "Card" | null;

type ViewButtonProps = {
  type: ViewMode;
  icon: LucideIcon;
  action: () => void;
};

const setViewMode = (mode: ViewMode) =>
  localStorage.setItem("viewMode", mode as string);

const getViewMode = () => localStorage.getItem("viewMode") as ViewMode;

const boardViewButtons: ViewButtonProps[] = [
  {
    type: "List",
    icon: List,
    action: () => setViewMode("List"),
  },
  {
    type: "Card",
    icon: CreditCardIcon,
    action: () => setViewMode("Card"),
  },
];
// TODO: Add children props for deffirent board views if it necessary

export const BoardView = () => {
  const [view] = useState<ViewMode>(getViewMode());

  // if (view == undefined) {
  //   throw new Error("No Default View Mode!");
  // }
  return (
    <>
      <div className="flex gap-2">
        {boardViewButtons.map((btn) => {
          const Icon = btn.icon;
          return (
            <Button
              key={btn.type}
              variant={view == btn.type ? "default" : "secondary"}
              onClick={() => {
                setViewMode(btn.type);
              }}
            >
              <Icon size={18} />
            </Button>
          );
        })}
      </div>
    </>
  );
};
