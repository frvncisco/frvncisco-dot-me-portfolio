import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// A row of buttons that stacks when it runs out of room, instead of breaking a label in two.
export function Actions({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3 *:whitespace-nowrap", className)}>{children}</div>
  );
}
