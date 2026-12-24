"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// shadcn's Tabs in Nightframe's look. Four one-word tabs fit a 320px screen. The panels are a container, so their cards can follow its width.
export function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root className={cn("@container min-w-0", className)} {...props} />;
}

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List className={cn("mb-4 flex @sm:gap-1", className)} {...props} />;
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

// From lg every panel lies in the same grid cell, so the tallest sets the height and nothing below
// moves when the tab changes. Hidden panels keep their place but not their focus or their voice.
export function TabsPanels(props: ComponentProps<"div">) {
  return <div className="grid *:col-start-1 *:row-start-1" {...props} />;
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      forceMount
      className={cn(
        "flex min-w-0 flex-col gap-2 rounded-lg data-[state=inactive]:invisible max-lg:data-[state=inactive]:hidden",
        className,
      )}
      {...props}
    />
  );
}
