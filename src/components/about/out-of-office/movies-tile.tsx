"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Grain, Shape } from "@/components/grain";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { title, line, list, links } = OUT_OF_OFFICE.movies;

const FRAME = 240; // from one still to the next, in CSS pixels: ten holes of the strip
const PAUSE = 2200; // on each still, in milliseconds
const SEATS = 7;

// A film strip that runs over a cinema screen, one still at a time: by itself while the mouse is on
// the tile, or at a press.
export function MoviesTile() {
  // Counts on past the last film, so the strip never has to run back.
  const [frame, setFrame] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setFrame(frame + 1), PAUSE);
    return () => clearTimeout(timer);
  }, [isRunning, frame]);

  const filmAt = (position: number) => list[(position + list.length) % list.length];

  return (
    <Tile
      tall
      onPointerEnter={(event) => setIsRunning(event.pointerType === "mouse")}
      onPointerLeave={() => setIsRunning(false)}
    >
      <TileCaption title={title} line={line} links={links} />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-4.5 h-49 overflow-hidden [--spacing:4px]"
      >
        <div
          className="absolute inset-0 film-strip"
          style={{ "--film-frame": frame % list.length } as React.CSSProperties}
        >
          <Grain picture="glow" core="tint" center={[0.78, 0.04]} scale={1} playOnHover />
        </div>
        {/* The ones at the ends are out of sight, and loaded before they are needed. */}
        {[-2, -1, 0, 1, 2].map((step) => {
          const { name, src, focus } = filmAt(frame + step + list.length);
          return (
            <div
              key={frame + step}
              className="absolute top-6 left-1/2 h-37 w-58 overflow-hidden rounded-sm bg-background transition-transform duration-(--duration-scene) ease-scene motion-reduce:transition-none"
              style={{ transform: `translateX(calc(-50% + ${step * FRAME}px))` }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="232px"
                loading="eager"
                style={{ objectPosition: focus }}
                className={cn(
                  "object-cover transition-opacity duration-(--duration-scene) ease-scene motion-reduce:transition-none",
                  step !== 0 && "opacity-45",
                )}
              />
              <p
                className={cn(
                  "absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-background/85 px-3 pt-7 pb-2.5 text-center text-button transition-opacity duration-(--duration-slow) motion-reduce:transition-none",
                  step !== 0 && "opacity-0",
                )}
              >
                {name}
              </p>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-x-0 top-55 flex h-12.5 justify-center overflow-hidden [--spacing:4px]">
        {Array.from({ length: SEATS }, (_, seat) => (
          <Shape key={seat} name="seat" core="dusk-rose" size={78} className="-mx-1.5" />
        ))}
      </div>
      <button
        type="button"
        aria-label="Next film"
        onClick={() => setFrame(frame + 1)}
        className="absolute inset-0 cursor-pointer rounded-lg focus-visible:-outline-offset-2"
      />
      <p aria-live={isRunning ? undefined : "polite"} className="sr-only">
        {filmAt(frame).name}
      </p>
    </Tile>
  );
}
