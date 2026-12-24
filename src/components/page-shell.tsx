import { SiteNav } from "@/components/nav/site-nav";

// The frame every page sits in: a column between two side lines, under a nav bar that floats at the
// top. Home carries `data-full`: the column and the lines go, so its hero runs edge to edge and up
// behind the bar. With `data-no-lines` (About) the lines are transparent, so nothing else moves.
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    // A container, so a page header's art can be as wide as the window without its scrollbar.
    <div className="group/shell @container flex min-h-dvh flex-col">
      <header className="pointer-events-none nav-frost sticky top-0 z-30 px-3 py-(--nav-gap) group-has-data-full/shell:-mb-(--nav-height-now) group-has-data-full/shell:nav-frost-on-scroll group-has-data-full/shell:pb-0 md:px-(--rail-inset-lg)">
        <SiteNav />
      </header>
      <div className="flex flex-1 flex-col md:px-(--rail-inset-lg) md:has-data-full:px-0">
        {/* scroll-mt: the sticky header must never cover what was just focused or jumped to. Not
            scroll-pt on <html>, which makes focusing the header's own links scroll the page. */}
        <div
          id="content"
          className="mx-auto flex w-full max-w-(--content-wide) flex-1 scroll-mt-(--nav-offset) flex-col **:scroll-mt-(--nav-offset) has-data-full:max-w-none md:border-x md:has-data-full:border-x-0 md:has-data-no-lines:border-transparent forced-colors:md:has-data-no-lines:border-[Canvas]"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
