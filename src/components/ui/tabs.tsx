"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import {
  Children,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import { cn } from "@/lib/utils";
import { useReel } from "./use-reel";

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

/**
 * A list with one row per child. Shows four rows, then moves: see useReel. For a panel as tall as its
 * parent instead, pass `max-h-none`.
 */
export function TabsContent({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.Content>) {
  const { panelRef, listRef, loops } = useReel();
  // The rows come in one after the other each time the tab opens.
  const rows = Children.toArray(children).map((row, index) => (
    <li
      key={index}
      style={{ "--row": index } as CSSProperties}
      className="group-data-[state=inactive]/panel:nth-[n+5]:hidden group-data-[state=active]/panel:motion-safe:animate-row-in"
    >
      {row}
    </li>
  ));
  return (
    <TabsPrimitive.Content
      ref={panelRef}
      forceMount
      data-loops={loops ? "" : undefined}
      className={cn(
        // A hidden panel holds the height it has when open: four rows and a bit of the fifth.
        "data-[state=inactive]:has-[li:nth-child(5)]:pb-12",
        "group/panel scrollbar-none flex max-h-(--rows) min-w-0 flex-col gap-2 overflow-y-auto rounded-lg data-dragging:cursor-grabbing! data-loops:cursor-grab data-loops:select-none data-[state=inactive]:invisible max-lg:data-[state=inactive]:hidden",
        // The fades would hide part of the focus ring, which sits inside so that it isn't cut off.
        "mask-[linear-gradient(transparent,black_var(--fade-top,0px),black_calc(100%-var(--fade,0px)),transparent)] focus-visible:mask-none focus-visible:-outline-offset-2",
        className,
      )}
      {...props}
    >
      <ul ref={listRef} className="flex shrink-0 flex-col gap-2">
        {rows}
      </ul>
      {loops && (
        // Its links work with a mouse or a finger, and are left out for keyboards and screen readers.
        <ul
          aria-hidden="true"
          ref={(copy) => copy?.querySelectorAll("a").forEach((link) => (link.tabIndex = -1))}
          className="flex shrink-0 flex-col gap-2 group-data-[state=inactive]/panel:hidden"
        >
          {rows}
        </ul>
      )}
    </TabsPrimitive.Content>
  );
}
