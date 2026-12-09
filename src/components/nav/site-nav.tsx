import { DATA } from "@/data/resume";
import { FEATURE_FLAGS } from "@/lib/flags";
import { cn } from "@/lib/utils";
import { navCell } from "./cell";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ThemeToggle } from "./theme-toggle";

// A server component, because the feature flags can only be read on the server.
export function SiteNav() {
  const items = DATA.navbar
    .filter((item) => item.flag === null || FEATURE_FLAGS[item.flag])
    .map(({ href, label }) => ({ href, label }));
  // The bar has no Home link; the logo does that job.
  const links = items.filter((item) => item.href !== "/");

  const logo = (
    <NavLink
      href="/"
      // Starts with the visible initials, so voice control can match it (WCAG 2.5.3).
      aria-label={`${DATA.initials}, ${DATA.name}, home`}
      className={cn(navCell, "w-14 shrink-0 font-heading text-wordmark md:w-[79px]")}
    >
      {DATA.initials}
    </NavLink>
  );

  // The 1px dividers are the gaps. At md the end cells are 1px narrower, because the column's side
  // border makes up the difference.
  return (
    <nav aria-label="Main" className="flex h-14 gap-px bg-border md:h-18">
      {logo}
      <div className="flex-1 bg-muted md:min-w-10" />
      <ThemeToggle className={cn(navCell, "w-14 shrink-0 md:w-20")} />
      {/* The links shrink when four of them don't fit (768 to about 850px). */}
      <ul className="hidden min-w-0 gap-px md:flex">
        {links.map((item) => (
          <li key={item.href} className="flex w-36 min-w-0 last:w-[143px]">
            <NavLink
              href={item.href}
              className={cn(
                navCell,
                "w-full font-mono text-label aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.75 aria-[current=page]:after:bg-ring",
              )}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <MobileMenu logo={logo} items={items} />
    </nav>
  );
}
