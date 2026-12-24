"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { useEffect, useRef, type ComponentProps, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// shadcn's Tabs in Nightframe's look. Four one-word tabs fit a 320px screen. The panels are a container, so their cards can follow its width.
export function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root className={cn("@container flex min-w-0 flex-col", className)} {...props} />
  );
}

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List className={cn("mb-4 flex shrink-0 @sm:gap-1", className)} {...props} />
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "min-h-(--control-touch) min-w-(--control-touch) cursor-pointer rounded-md px-2 text-button-sm text-muted-foreground transition-colors hover:text-foreground data-[state=active]:bg-surface-2 data-[state=active]:text-foreground motion-reduce:transition-none @sm:px-3 @sm:text-button @lg:px-4 forced-colors:data-[state=active]:border",
        className,
      )}
      // Radix focuses the tab by script on a click, which would show the keyboard's focus ring.
      onMouseDown={(event) => event.currentTarget.focus({ focusVisible: false })}
      {...props}
    />
  );
}

// From lg every panel lies in the same grid cell, so nothing below moves when the tab changes: the
// tallest sets the height, or the parent does if it has one. Hidden panels keep their place but not
// their focus or their voice.
export function TabsPanels(props: ComponentProps<"div">) {
  return (
    <div
      className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] *:col-start-1 *:row-start-1"
      {...props}
    />
  );
}

const ROWS = 4;
const PEEK = 48; // How much of the next row shows, gap included.
const FADE = 64;

// Sets --rows, the height of the first four rows and a bit of the fifth, and --fade, the height of
// the fade at the bottom. The fade shrinks to nothing over the last bit of scrolling.
function useScrollFade() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;
    const update = () => {
      const last = panel.children[ROWS - 1];
      if (last && panel.children.length > ROWS) {
        const height =
          last.getBoundingClientRect().bottom - panel.children[0].getBoundingClientRect().top;
        panel.style.setProperty("--rows", `${height + PEEK}px`);
      }
      const left = panel.scrollHeight - panel.clientHeight - panel.scrollTop;
      panel.style.setProperty("--fade", `${Math.min(Math.max(left, 0), FADE)}px`);
    };
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    for (const row of panel.children) observer.observe(row);
    panel.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      panel.removeEventListener("scroll", update);
    };
  }, []);
  return ref;
}

/** Shows four rows, then scrolls. For a panel as tall as its parent instead, pass `max-h-none`. */
export function TabsContent({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      ref={useScrollFade()}
      forceMount
      className={cn(
        "flex max-h-(--rows) min-w-0 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] flex-col gap-2 overflow-y-auto rounded-lg *:shrink-0 data-[state=inactive]:invisible max-lg:data-[state=inactive]:hidden",
        // The fade would hide part of the focus ring, which sits inside so that it isn't cut off.
        "mask-[linear-gradient(to_top,transparent,black_var(--fade,0px))] focus-visible:mask-none focus-visible:-outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}
