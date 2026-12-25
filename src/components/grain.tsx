"use client";

import { useEffect, useRef } from "react";
import type { Center, PictureName, Quiet } from "@/lib/grain/art";
import { rampFor, type ArtColors } from "@/lib/grain/colors";
import { mountGrain } from "@/lib/grain/paint";
import { mountShape } from "@/lib/grain/paint-shape";
import type { ShapeName } from "@/lib/grain/shapes";
import { usePageTheme } from "@/lib/page-theme";
import { cn } from "@/lib/utils";

type GrainProps = ArtColors & {
  picture: PictureName;
  center?: Center;
  /** The size of the forms. They suit a small box at 0.5, and a full-width one at 1. */
  scale?: number;
  /** Plays while the pointer or focus is on the link, button or tile around it. */
  playOnHover?: boolean;
  /** Dims the picture behind the words, which are in an element beside it marked `data-quiet`. */
  quiet?: Quiet;
  className?: string;
};

// One of Nightframe's patterns or noises, filling its box. For art behind a page's words, use
// <GrainArt>.
// The box must keep its size: the picture is drawn again whenever it changes, which flickers.
export function Grain({
  picture,
  core,
  accent,
  center = [0.5, 0.5],
  scale = 0.5,
  playOnHover = false,
  quiet,
  className,
}: GrainProps) {
  const host = useRef<HTMLSpanElement>(null);
  const ramp = rampFor({ core, accent }, usePageTheme());
  const [x, y] = center;

  useEffect(() => {
    if (!host.current) return;
    return mountGrain(host.current, {
      picture,
      center: [x, y],
      quiet,
      motion: playOnHover ? "hover" : "still",
      scale,
      navHeight: 0,
      ramp: ramp.at,
    });
  }, [picture, x, y, playOnHover, quiet, scale, ramp]);

  return (
    <span
      ref={host}
      aria-hidden="true"
      className={cn("block size-full overflow-hidden", className)}
      style={{ background: ramp.dark }}
    />
  );
}

type ShapeProps = ArtColors & {
  name: ShapeName;
  /** In CSS pixels. Left out, it fills its box, which must be square. */
  size?: number;
  playOnHover?: boolean;
  className?: string;
};

// One of Nightframe's cut-out shapes. Decoration: the words beside it say what it is.
export function Shape({ name, size, core, accent, playOnHover = false, className }: ShapeProps) {
  const host = useRef<HTMLSpanElement>(null);
  const ramp = rampFor({ core, accent }, usePageTheme());

  useEffect(() => {
    if (!host.current) return;
    return mountShape(host.current, {
      shape: name,
      motion: playOnHover ? "hover" : "still",
      ramp: ramp.at,
    });
  }, [name, playOnHover, ramp]);

  return (
    <span
      ref={host}
      aria-hidden="true"
      className={cn("block shrink-0", size === undefined && "size-full", className)}
      style={{ width: size, height: size }}
    />
  );
}
