import BlurFade from "@/components/magicui/blur-fade";
import { SiteNav } from "@/components/nav/site-nav";
import { cn } from "@/lib/utils";

// The frame every page sits in: a boxed column with full-width rules. The top and bottom rules are
// overlays, so they add no height and the nav rule lands at exactly 56px / 72px.
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      {/* Opaque, so scrolled content doesn't show through the side margins. */}
      <header className="sticky top-0 z-30 bg-background">
        <Column>
          {/* Inside the header: a wrapper around it would break `sticky`. */}
          <BlurFade>
            <SiteNav />
          </BlurFade>
        </Column>
        <Rule />
        <Rule className="absolute inset-x-0 top-0 hidden md:block" />
      </header>
      {/* scroll-mt: the sticky header must never cover what was just focused or jumped to. Not
          scroll-pt on <html>, which makes focusing the header's own links scroll the page. */}
      <Column
        id="content"
        className="flex flex-1 scroll-mt-[57px] flex-col **:scroll-mt-[57px] md:scroll-mt-[73px] md:**:scroll-mt-[73px]"
      >
        {children}
      </Column>
      <Rule className="absolute inset-x-0 bottom-0 hidden md:block" />
    </div>
  );
}

function Column({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-375 md:w-[calc(100%-4rem)] md:border-x", className)}
      {...props}
    />
  );
}

function Rule({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-px shrink-0 bg-border", className)} />;
}
