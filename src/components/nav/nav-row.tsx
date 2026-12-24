import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

// The nav bar on the left of the page column and the one button on the right, over the page. Only
// those two take clicks; the space around them belongs to the page.
export function NavRow({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none mx-auto flex max-w-(--content-wide) justify-between gap-2 *:pointer-events-auto">
      {children}
      {/* As tall as the bar beside it, with the same corners. */}
      <Button
        asChild
        variant="primary"
        size="lg"
        arrow
        className="min-h-0 rounded-lg whitespace-nowrap pointer-coarse:min-h-0"
      >
        <Link href={DATA.cta.href}>{DATA.cta.label}</Link>
      </Button>
    </div>
  );
}
