"use client";
import { useSidebar } from "@/components/ui/sidebar";
import React from "react";
export default ({ children }: { children: React.ReactNode }) => {
  const { open } = useSidebar();
  if (!open) return null;
  return <>{children}</>;
};
