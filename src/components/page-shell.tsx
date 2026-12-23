import BlurFade from "@/components/magicui/blur-fade";
import { SiteNav } from "@/components/nav/site-nav";

// The frame every page sits in: a column between two hatched margins, under a sticky nav. Pages
// built with ContentPage carry `data-contained` and get the narrower column.
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col [--column:var(--content-max)] has-data-contained:[--column:var(--content-wide)]">
      {/* Opaque, so scrolled content doesn't show through the side margins. */}
      <header className="sticky top-0 z-30 border-b bg-background md:px-(--rail-inset-lg)">
        <div className="mx-auto max-w-(--column) md:border-x">
          {/* Inside the header: a wrapper around it would break `sticky`. */}
          <BlurFade>
            <SiteNav />
          </BlurFade>
        </div>
      </header>
      <div className="flex flex-1 flex-col hatched md:px-(--rail-inset-lg)">
        {/* scroll-mt: the sticky header must never cover what was just focused or jumped to. Not
            scroll-pt on <html>, which makes focusing the header's own links scroll the page. */}
        <div
          id="content"
          className="mx-auto flex w-full max-w-(--column) flex-1 scroll-mt-(--nav-offset) flex-col border-x bg-background **:scroll-mt-(--nav-offset)"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
