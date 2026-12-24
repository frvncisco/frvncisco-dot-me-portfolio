"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Icon } from "@/components/icons";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { NavLink } from "./nav-link";
import { NavRow } from "./nav-row";

const MENU_ID = "mobile-menu";
// Pulled out by the space around the icon, so the icon ends on the bar's text edge.
const ICON_BUTTON =
  "-mr-3 flex size-(--control-touch) shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-muted focus-visible:-outline-offset-2 motion-reduce:transition-none";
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
        className={`${ICON_BUTTON} md:hidden`}
      >
        <Icon name="menu" />
      </SheetTrigger>

      <SheetContent
        id={MENU_ID}
        aria-describedby={undefined}
        // Any link closes the menu, including the one for the page you're on.
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
        // Close sits where the menu button was. Radix would pick the logo.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          closeButton.current?.focus();
        }}
        // At md the menu button is hidden, so focus goes to the first link instead.
        onCloseAutoFocus={(event) => {
          if (!window.matchMedia(DESKTOP).matches) return;
          event.preventDefault();
          document.querySelector<HTMLElement>("header nav a")?.focus();
        }}
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="shrink-0 border-b px-3 py-(--nav-gap)">
          <NavRow>
            <div className="nav-bar flex items-center justify-between gap-4">
              {logo}
              <SheetClose ref={closeButton} aria-label="Close menu" className={ICON_BUTTON}>
                <Icon name="close" />
              </SheetClose>
            </div>
          </NavRow>
        </div>
        <nav aria-label="Main" className="flex-1 overflow-y-auto">
          <ul>
            {items.map((item, index) => (
              <li key={item.href} className="border-b">
                <BlurFade delay={0.04 * (index + 1)}>
                  <NavLink
                    href={item.href}
                    className="flex min-h-(--nav-item) items-center px-5 font-heading text-menu transition-[background-color] hover:bg-muted focus-visible:-outline-offset-2 aria-[current=page]:shadow-[inset_3px_0_0_var(--ring)] motion-reduce:transition-none forced-colors:aria-[current=page]:border-l-3 forced-colors:aria-[current=page]:border-[Highlight]"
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
