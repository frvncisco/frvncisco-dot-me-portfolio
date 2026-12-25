"use client";

import { useEffect, useRef, useState } from "react";
import { Shape } from "@/components/grain";
import type { ArtColors } from "@/lib/grain/colors";
import type { ShapeName } from "@/lib/grain/shapes";
import { cn } from "@/lib/utils";

type StampedLetter = {
  letter: string;
  shape: ShapeName;
  colors: ArtColors;
  /** In em: the width of the stamp, and how far its middle sits above the middle of the line. */
  size: number;
  lift: number;
};

const NAME: StampedLetter[] = [
  { letter: "F", shape: "flower", colors: { core: "dusk-rose" }, size: 0.68, lift: 0 },
  { letter: "r", shape: "petal", colors: { core: "dusk-amber" }, size: 0.54, lift: -0.06 },
  {
    letter: "a",
    shape: "wheel",
    colors: { core: "dusk-indigo", accent: "dusk-lavender" },
    size: 0.58,
    lift: -0.06,
  },
  { letter: "n", shape: "moon", colors: { core: "dusk-lavender" }, size: 0.62, lift: -0.06 },
  { letter: "c", shape: "seal", colors: { core: "dusk-amber" }, size: 0.56, lift: -0.06 },
  {
    letter: "i",
    shape: "tower",
    colors: { core: "dusk-rose", accent: "dusk-amber" },
    size: 0.76,
    lift: 0.05,
  },
  { letter: "s", shape: "spiral", colors: { core: "dusk-rose" }, size: 0.54, lift: -0.06 },
  {
    letter: "c",
    shape: "globe",
    colors: { core: "dusk-indigo", accent: "dusk-lavender" },
    size: 0.56,
    lift: -0.06,
  },
  { letter: "o", shape: "ball", colors: { core: "dusk-lavender" }, size: 0.62, lift: -0.06 },
];

// How long a stamp stays, in milliseconds.
const AFTER_MOUSE = 900;
const AFTER_TAP = 1800;

// The letter keeps its place under the stamp, so nothing around it moves.
function Letter({ letter, shape, colors, size, lift }: StampedLetter) {
  const [isStamp, setIsStamp] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (duration?: number) => {
    clearTimeout(timer.current);
    setIsStamp(true);
    if (duration) timer.current = window.setTimeout(() => setIsStamp(false), duration);
  };

  return (
    <span
      data-tile
      className="relative inline-block"
      onPointerEnter={(event) => event.pointerType === "mouse" && show()}
      onPointerLeave={(event) => event.pointerType === "mouse" && show(AFTER_MOUSE)}
      onPointerUp={(event) => event.pointerType !== "mouse" && show(AFTER_TAP)}
    >
      <span
        className={cn(
          "inline-block transition motion-reduce:transition-none",
          isStamp && "scale-60 opacity-0",
        )}
      >
        {letter}
      </span>
      <span
        className={cn(
          "pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 transition duration-(--duration-slow) ease-spring motion-reduce:transition-none",
          !isStamp && "scale-40 -rotate-30 opacity-0 duration-(--duration-base) ease-standard",
        )}
        style={{ width: `${size}em`, height: `${size}em`, marginTop: `${-lift}em` }}
      >
        <Shape name={shape} {...colors} playOnHover />
      </span>
    </span>
  );
}

// The title of About. Each letter of the name turns into a stamp under the mouse, or at a tap, and
// comes back a moment later. A screen reader gets the plain words.
export function StampTitle({ className }: { className?: string }) {
  return (
    <h1 className={cn("text-display-2xl", className)}>
      About <span className="sr-only">Francisco</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {NAME.map((stamped, index) => (
          <Letter key={index} {...stamped} />
        ))}
      </span>
    </h1>
  );
}
