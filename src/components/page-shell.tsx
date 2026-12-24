import BlurFade from "@/components/magicui/blur-fade";
import { SiteNav } from "@/components/nav/site-nav";

// The frame every page sits in: a column between two side lines, under a sticky nav. Home carries
// `data-full`, which drops the column and the lines so its hero runs edge to edge.
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    // A container, so a page header's art can be as wide as the window without its scrollbar.
    <div className="@container flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b bg-background page-inset">
        {/* Inside the header: a wrapper around it would break `sticky`. */}
        <BlurFade>
          <SiteNav />
        </BlurFade>
      </header>
      <div className="flex flex-1 flex-col md:px-(--rail-inset-lg) md:has-data-full:px-0">
        {/* scroll-mt: the sticky header must never cover what was just focused or jumped to. Not
            scroll-pt on <html>, which makes focusing the header's own links scroll the page. */}
        <div
          id="content"
          className="mx-auto flex w-full max-w-(--content-wide) flex-1 scroll-mt-(--nav-offset) flex-col **:scroll-mt-(--nav-offset) has-data-full:max-w-none md:border-x md:has-data-full:border-x-0"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
