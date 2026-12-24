"use client";

import * as SheetPrimitive from "@radix-ui/react-dialog";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// shadcn's Sheet, cut down to what the mobile menu uses: no sides, slide or built-in close. The
// content is a clear layer over the dimmed page; the caller draws the panel, and fades it with
// `group-data-[state=…]/sheet`. The layer itself doesn't fade: its closing animation changes nothing,
// it only keeps the layer there until the panel is gone.
const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetClose = SheetPrimitive.Close;
const SheetTitle = SheetPrimitive.Title;

function SheetContent({ className, ...props }: ComponentProps<typeof SheetPrimitive.Content>) {
  return (
    <SheetPrimitive.Portal>
      {/* Dims the page. Radix does its scroll lock here. */}
      <SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-background/60 duration-150 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <SheetPrimitive.Content
        className={cn(
          "group/sheet fixed inset-0 z-50 flex flex-col transition-none duration-150 data-[state=closed]:animate-out",
          className,
        )}
        {...props}
      />
    </SheetPrimitive.Portal>
  );
}

export { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger };
