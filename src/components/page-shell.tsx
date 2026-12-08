import { cn } from "@/lib/utils";

// The frame every page sits in: a boxed column with full-width rules. The top and bottom rules are
// overlays, so they add no height and the nav rule lands at exactly 56px / 72px.
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <Rule className="absolute inset-x-0 top-0 hidden md:block" />
      {/* Nav slot: the navbar goes here. */}
      <Column className="h-14 bg-muted md:h-18" />
      <Rule />
      <Column id="content" className="flex flex-1 flex-col">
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
