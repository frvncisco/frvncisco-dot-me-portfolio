import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CtaButton } from "./cta-button";

// The nav bar on the left of the page column and the one button on the right, over the page. Only
// those two take clicks; the space around them belongs to the page.
export function NavRow({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "pointer-events-none mx-auto flex max-w-(--content-wide) justify-between gap-1 *:pointer-events-auto",
        className,
      )}
    >
      {children}
      <CtaButton />
    </div>
  );
}
