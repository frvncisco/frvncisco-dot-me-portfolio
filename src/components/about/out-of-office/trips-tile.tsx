"use client";

import { useEffect, useRef, useState } from "react";
import { Grain } from "@/components/grain";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { durations } from "@/lib/theme-colors";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { line, list } = OUT_OF_OFFICE.trips;

const SHADE_MS = durations["duration-enter"] + 80; // the shade comes down, then a moment in the dark
const neighbor =
  "absolute top-11 [--spacing:4px] h-51.5 w-45 rounded-full border-2 border-line-control bg-background opacity-40";

// A plane window. A press pulls the shade down, and it opens on the next place.
export function TripsTile() {
  const [trip, setTrip] = useState(0);
  const [isShut, setIsShut] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const { place, art } = list[trip];
  const showNext = () => {
    if (isShut) return;
    const next = () => {
      setTrip((trip + 1) % list.length);
      setIsShut(false);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return next();
    setIsShut(true);
    timer.current = window.setTimeout(next, SHADE_MS);
  };

  return (
    <Tile tall>
      <TileCaption
        isLive
        title={
          <>
            <span aria-hidden="true">ATL → </span>
            <span className="sr-only">Atlanta to </span>
            {place}
          </>
        }
        line={line}
      />
      <div className={cn(neighbor, "right-[calc(50%+--spacing(29))]")} />
      <div className={cn(neighbor, "left-[calc(50%+--spacing(29))]")} />
      <div className="absolute top-4 left-1/2 h-65.5 w-50 -translate-x-1/2 rounded-full border-2 border-line-control p-2 transition-transform duration-(--duration-slow) ease-spring [--spacing:4px] group-hover/tile:scale-[1.025] motion-reduce:transition-none">
        <div className="relative size-full overflow-hidden rounded-full">
          <Grain {...art} picture="horizon" playOnHover />
          <div
            className={cn(
              "absolute inset-0 transition-transform duration-(--duration-enter) ease-standard motion-reduce:transition-none",
              !isShut && "-translate-y-[101%]",
            )}
          >
            <Grain picture="glow" core="tint" center={[0.7, 0.1]} scale={1} />
            <span className="absolute bottom-4 left-1/2 h-1.5 w-11 -translate-x-1/2 rounded-full bg-background/60" />
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label="Next trip"
        onClick={showNext}
        className="absolute inset-0 cursor-pointer rounded-lg focus-visible:-outline-offset-2"
      />
    </Tile>
  );
}
