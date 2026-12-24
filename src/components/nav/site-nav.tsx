import BlurFade from "@/components/magicui/blur-fade";
import { Logo } from "@/components/logo";
import { DATA } from "@/data/resume";
import { FEATURE_FLAGS } from "@/lib/flags";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { NavRow } from "./nav-row";

// A server component, because the feature flags can only be read on the server.
export function SiteNav() {
  const items = DATA.navbar
    .filter((item) => item.flag === null || FEATURE_FLAGS[item.flag])
    .map(({ href, label }) => ({ href, label }));

  const logo = (
    <NavLink
      href="/"
      aria-label={`${DATA.name}, home`}
      // Pulled out by the space around the logo, so it starts on the page's text edge.
      className="-ml-2 flex size-(--control-touch) shrink-0 items-center justify-center rounded-md focus-visible:-outline-offset-2"
    >
      <Logo />
    </NavLink>
  );

  return (
    // The open phone menu draws this row itself, above the dimmed page. Two would show as doubles.
    <NavRow className="[body:has(#mobile-menu)_&]:invisible">
      <nav aria-label="Main" className="nav-bar">
        {/* Inside the bar: on or around it, the fade would switch off the bar's own blur. */}
        <BlurFade className="flex h-full items-center justify-between gap-4">
          {logo}
          {/* Pulled in and out by the links' own padding, so the gaps are measured between words. */}
          <ul className="-mr-3 -ml-2 hidden gap-1 md:flex">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="flex min-h-(--control-touch) items-center rounded-md px-3 text-body underline decoration-foreground/45 decoration-1 underline-offset-6 transition-[text-decoration-color] hover:decoration-foreground focus-visible:-outline-offset-2 aria-[current=page]:decoration-ring aria-[current=page]:decoration-2 motion-reduce:transition-none forced-colors:aria-[current=page]:decoration-3"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <MobileMenu logo={logo} items={items} />
        </BlurFade>
      </nav>
    </NavRow>
  );
}
