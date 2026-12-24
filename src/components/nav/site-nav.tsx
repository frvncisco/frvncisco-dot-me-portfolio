import { DATA } from "@/data/resume";
import { FEATURE_FLAGS } from "@/lib/flags";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

// A server component, because the feature flags can only be read on the server.
export function SiteNav() {
  const items = DATA.navbar
    .filter((item) => item.flag === null || FEATURE_FLAGS[item.flag])
    .map(({ href, label }) => ({ href, label }));
  // The bar has no Home link; the name does that job.
  const links = items.filter((item) => item.href !== "/");

  const name = (
    <NavLink
      href="/"
      // Starts with the visible name, so voice control can match it (WCAG 2.5.3).
      aria-label={`${DATA.name}, home`}
      className="flex min-h-(--control-touch) items-center rounded-sm font-name text-wordmark whitespace-nowrap"
    >
      {DATA.name}
    </NavLink>
  );

  return (
    <nav aria-label="Main" className="flex h-(--nav-bar) items-center justify-between">
      {name}
      {/* Pulled out by the links' own padding, so the last word ends on the page's text edge. */}
      <ul className="-mr-4 hidden md:flex">
        {links.map((item) => (
          <li key={item.href}>
            <NavLink
              href={item.href}
              className="flex min-h-(--control-touch) items-center rounded-md px-4 text-body text-muted-foreground transition-colors group-has-data-full/shell:text-foreground hover:text-foreground focus-visible:-outline-offset-2 aria-[current=page]:text-foreground motion-reduce:transition-none forced-colors:aria-[current=page]:underline forced-colors:aria-[current=page]:underline-offset-4"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <MobileMenu name={name} items={items} />
    </nav>
  );
}
