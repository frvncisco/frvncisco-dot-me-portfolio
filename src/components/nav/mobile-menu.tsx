"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Icon } from "@/components/icons";
import { OutLink } from "@/components/out-link";
import { DATA } from "@/data/resume";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { NavLink } from "./nav-link";
import { NavRow } from "./nav-row";

const CONTACT = [
  { name: "LinkedIn", icon: "linkedin", href: DATA.contact.social.LinkedIn },
  { name: "GitHub", icon: "github", href: DATA.contact.social.GitHub },
  { name: "Email", icon: "email", href: `mailto:${DATA.contact.email}` },
] as const;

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
        // Radix hides the page's scrollbar, so the row leaves room for it, or it would shift.
        className="py-(--nav-gap) pr-[calc(--spacing(3)+var(--removed-body-scroll-bar-size,0px))] pl-3"
        aria-describedby={undefined}
        // Any link closes the menu, including the one for the page you're on, and so does a tap beside
        // the panel. The content spans the window, so Radix sees no tap outside it.
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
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
        {/* Takes the place of the page's row, which SiteNav hides meanwhile, so only the icon changes. */}
        <div className="mb-(--nav-gap) shrink-0">
          <NavRow>
            <div className="nav-bar flex items-center justify-between gap-4">
              {logo}
              <SheetClose ref={closeButton} aria-label="Close menu" className={ICON_BUTTON}>
                <Icon name="close" />
              </SheetClose>
            </div>
          </NavRow>
        </div>
        <div className="overflow-y-auto overscroll-contain rounded-lg border bg-background px-4 pb-4 duration-150 fill-mode-forwards group-data-[state=closed]/sheet:animate-out group-data-[state=closed]/sheet:fade-out-0 group-data-[state=open]/sheet:animate-in group-data-[state=open]/sheet:fade-in-0">
          <nav aria-label="Main">
            <ul>
              {items.map((item, index) => (
                <li key={item.href} className="border-b">
                  <BlurFade delay={0.04 * index}>
                    <NavLink
                      href={item.href}
                      className="group flex min-h-(--nav-item) items-center gap-4 font-heading text-menu focus-visible:-outline-offset-2"
                    >
                      {/* Already the right size, in a format every browser reads. */}
                      <Image
                        src={`/nav${item.href}.webp`}
                        alt=""
                        width={64}
                        height={64}
                        unoptimized
                        loading="eager"
                        className="size-16 rounded-md bg-muted"
                      />
                      <span className="decoration-ring decoration-2 underline-offset-8 group-aria-[current=page]:underline">
                        {item.label}
                      </span>
                    </NavLink>
                  </BlurFade>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Social profiles">
            <ul className="flex flex-wrap gap-2 pt-4">
              {CONTACT.map(({ name, icon, href }) => (
                <li key={name}>
                  <OutLink
                    href={href}
                    className="flex min-h-(--control-touch) items-center gap-2 rounded-md bg-muted px-3 text-button-sm transition-colors hover:bg-surface-2 focus-visible:-outline-offset-2 motion-reduce:transition-none forced-colors:border"
                  >
                    <Icon name={icon} className="text-muted-foreground" />
                    {name}
                  </OutLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}
