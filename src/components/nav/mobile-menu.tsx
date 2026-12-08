"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navCell } from "./cell";
import { NavLink } from "./nav-link";
import { ThemeToggle } from "./theme-toggle";

const MENU_ID = "mobile-menu";
const DESKTOP = "(min-width: 48rem)"; // Tailwind's md

export function MobileMenu({
  logo,
  items,
}: {
  logo: ReactNode;
  items: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    // The menu lives in the layout, so Back would change the page underneath it.
    const close = () => setOpen(false);
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("popstate", close);
    };
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Our own id: Radix only sets aria-controls while the menu is open. */}
      <SheetTrigger
        aria-label="Open menu"
        aria-controls={MENU_ID}
        className={cn(navCell, "w-14 shrink-0 cursor-pointer md:hidden")}
      >
        <span aria-hidden className="flex flex-col gap-1">
          <span className="h-0.5 w-5.5 bg-foreground" />
          <span className="h-0.5 w-5.5 bg-foreground" />
          <span className="h-0.5 w-5.5 bg-foreground" />
        </span>
      </SheetTrigger>

      <SheetContent
        id={MENU_ID}
        aria-describedby={undefined}
        // Any link closes the menu, including the one for the page you're on.
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
        // Close sits where the menu button was. Radix would pick the theme toggle.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          closeButton.current?.focus();
        }}
        // At md the menu button is hidden, so focus can't go back to it.
        onCloseAutoFocus={(event) => {
          if (!window.matchMedia(DESKTOP).matches) return;
          event.preventDefault();
          document.querySelector<HTMLElement>("header [data-theme-toggle]")?.focus();
        }}
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="flex h-14 shrink-0 gap-px bg-border">
          {logo}
          <div className="flex-1 bg-muted" />
          <ThemeToggle className={cn(navCell, "w-14 shrink-0")} />
          <SheetClose
            ref={closeButton}
            aria-label="Close menu"
            className={cn(navCell, "w-14 shrink-0 cursor-pointer")}
          >
            <span aria-hidden className="relative size-6">
              <span className="absolute top-1/2 left-0 h-0.5 w-6 -translate-y-1/2 rotate-45 bg-foreground" />
              <span className="absolute top-1/2 left-0 h-0.5 w-6 -translate-y-1/2 -rotate-45 bg-foreground" />
            </span>
          </SheetClose>
        </div>
        <div className="h-px shrink-0 bg-border" />
        <nav aria-label="Main" className="flex-1 overflow-y-auto">
          <ul>
            {items.map((item, index) => (
              <li key={item.href} className="border-b">
                <BlurFade delay={0.04 * (index + 1)}>
                  <NavLink
                    href={item.href}
                    className="relative flex h-26 items-center pl-6 font-heading text-menu transition-[background-color] hover:bg-muted focus-visible:-outline-offset-5 aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-0 aria-[current=page]:before:left-0 aria-[current=page]:before:w-0.75 aria-[current=page]:before:bg-ring"
                  >
                    {item.label}
                  </NavLink>
                </BlurFade>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
