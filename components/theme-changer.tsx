"use client";

import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { SunMoon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  classname?: string | null;
};

export default (props: Props) => {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      className={cn("w-fit", props.classname)}
      variant={"ghost"}
      onClick={() => {
        setTheme(theme === "dark" ? "light" : "dark");
      }}
    >
      <SunMoon size={16} />
    </Button>
  );
};
