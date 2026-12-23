import { DATA } from "@/data/resume";
import { FEATURE_FLAGS } from "@/lib/flags";
import { cn } from "@/lib/utils";
import { navCell, navIconCell } from "./cell";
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
      className={cn(navCell, "w-(--nav-bar) shrink-0 font-heading text-wordmark md:w-(--nav-cell)")}
    >
      {DATA.initials}
    </NavLink>
  );

  return (
    <nav aria-label="Main" className="flex h-(--nav-bar) bg-muted">
      {logo}
      <div className="flex-1 border-l md:min-w-10" />
      <ThemeToggle className={navIconCell} />
      {/* The links shrink when four of them don't fit (768 to about 850px). */}
      <ul className="hidden min-w-0 md:flex">
        {links.map((item) => (
          <li key={item.href} className="flex w-(--nav-link) min-w-0 border-l">
            <NavLink
              href={item.href}
              className={cn(
                navCell,
                "w-full font-mono text-label aria-[current=page]:shadow-[inset_0_-3px_0_var(--ring)] forced-colors:aria-[current=page]:border-b-3 forced-colors:aria-[current=page]:border-[Highlight]",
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
