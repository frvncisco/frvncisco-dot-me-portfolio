import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { NavLink } from "./nav-link";

// The nav bar on the left of the page column and the one button on the right, over the page. Only
// those two take clicks; the space around them belongs to the page.
export function NavRow({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none mx-auto flex max-w-(--content-wide) justify-between gap-1 *:pointer-events-auto">
      {children}
      {/* As tall as the bar beside it, with the same corners. Its clear border stands for the bar's
          faint edge: without it the light button looks taller than the dark bar. */}
      <Button
        asChild
        variant="primary"
        size="lg"
        arrow
        className="min-h-0 rounded-lg border border-transparent bg-clip-padding pointer-coarse:min-h-0"
      >
        {/* Not marked as the current page: the link in the bar already is. */}
        <NavLink href={DATA.cta.href} aria-current={undefined}>
          {DATA.cta.label}
        </NavLink>
      </Button>
    </div>
  );
}
