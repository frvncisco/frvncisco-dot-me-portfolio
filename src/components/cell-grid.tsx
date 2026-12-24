import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Cells split by 1px lines. The lines are the gaps showing this element's own background, so every
// cell needs a background. High-contrast mode replaces backgrounds, except for system colors.
export function CellGrid({
  columns = 1,
  className,
  ...props
}: ComponentProps<"div"> & { columns?: 1 | 2 }) {
  return (
    <div
      data-cells
      className={cn(
        "grid gap-px border-y bg-border forced-colors:bg-[CanvasText]",
        columns === 2 && "sm:grid-cols-2",
        className,
      )}
      {...props}
    />
  );
}

// The empty band before the footer. After a grid it skips its top rule, which the grid already has.
export function Spacer() {
  return (
    <div
      aria-hidden="true"
      className="h-32 shrink-0 border-y bg-background [[data-cells]+&]:border-t-0"
    />
  );
}
