"use client";

import { useEffect, useRef } from "react";
import type { Center, PictureName, Quiet } from "@/lib/grain/art";
import { rampFor } from "@/lib/grain/colors";
import { mountGrain } from "@/lib/grain/paint";
import { toHex } from "@/lib/grain/ramp";
import { cn } from "@/lib/utils";

const RAMP = rampFor({ core: "dusk-lavender", accent: "dusk-amber" }, "dark");
const LIGHTER = toHex(RAMP.at(0.4));

type GrainArtProps = {
  picture: PictureName;
  center: Center;
  /** Where the center sits below 768px. */
  phoneCenter?: Center;
  /** How the picture dims behind the words, which are the sibling marked `data-quiet`. */
  quiet: Quiet;
  /** Plays once: slows down for 15 seconds, then rests. */
  moving?: boolean;
  /** The site's nav lies over the top of the picture, which dims there. */
  underNav?: boolean;
  className?: string;
};

// Nightframe's grain art, plum to amber, filling its parent behind the content. The parent needs
// `relative isolate` and a child marked `data-quiet`. Until the script runs, and without one, the
// plain gradient shows.
export function GrainArt({
  picture,
  center,
  phoneCenter = center,
  quiet,
  moving = false,
  underNav = false,
  className,
}: GrainArtProps) {
  const host = useRef<HTMLDivElement>(null);
  const [x, y] = center;
  const [phoneX, phoneY] = phoneCenter;

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const phone = window.matchMedia("(width < 48rem)");
    let stop = () => {};
    const mount = () => {
      stop();
      stop = mountGrain(element, {
        picture,
        quiet,
        motion: moving ? "once" : "still",
        scale: 1,
        navHeight: underNav ? (document.querySelector("header")?.offsetHeight ?? 0) : 0,
        center: phone.matches ? [phoneX, phoneY] : [x, y],
        ramp: RAMP.at,
      });
    };
    mount();
    phone.addEventListener("change", mount);
    return () => {
      phone.removeEventListener("change", mount);
      stop();
    };
  }, [picture, quiet, moving, underNav, x, y, phoneX, phoneY]);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-1 overflow-hidden contrast-more:opacity-40 forced-colors:hidden",
        className,
      )}
      style={{ background: `linear-gradient(to top right, ${RAMP.dark} 45%, ${LIGHTER})` }}
    />
  );
}
