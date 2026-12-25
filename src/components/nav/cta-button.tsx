"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { NavLink } from "./nav-link";

// "Work with me". Dark on the page it leads to, where the email button is the one to press.
export function CtaButton() {
  const isHere = usePathname() === DATA.cta.href;
  return (
    // As tall as the bar beside it, with the same corners. When light, its border is clear and stands
    // for the bar's faint edge: without it the button looks taller than the dark bar.
    <Button
      asChild
      variant={isHere ? "ghost" : "primary"}
      size="lg"
      arrow
      className={cn(
        "min-h-0 rounded-lg border bg-clip-padding pointer-coarse:min-h-0",
        isHere ? "bg-muted text-foreground" : "border-transparent",
      )}
    >
      {/* Not marked as the current page: the link in the bar already is. */}
      <NavLink href={DATA.cta.href} aria-current={undefined}>
        {DATA.cta.label}
      </NavLink>
    </Button>
  );
}
