"use client";
import dynamic from "next/dynamic";
export const Editor = dynamic(() => import("./editor"), { ssr: false });
export const ViewEditor = dynamic(() => import("./view-editor"), {
  ssr: false,
});
