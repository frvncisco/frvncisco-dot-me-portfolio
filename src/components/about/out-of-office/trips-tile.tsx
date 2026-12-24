"use client";

import { useState } from "react";
import { Grain } from "@/components/grain";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { Tile, TileCaption } from "./tile";

const { line, list } = OUT_OF_OFFICE.trips;

// Three plane windows, one trip each. The one you press grows and names the place.
export function TripsTile() {
  const [open, setOpen] = useState(1);
  return (
    <Tile tall>
      <div
        role="group"
        aria-label="Trips"
        className="absolute inset-x-0 top-5.5 flex h-65 items-center justify-center gap-3 @max-[21rem]:scale-84"
      >
        {list.map(({ place, art }, index) => (
          <button
            key={place}
            type="button"
            aria-label={place}
            aria-pressed={index === open}
            onClick={() => setOpen(index)}
            className="h-44 w-21.5 shrink-0 cursor-pointer rounded-full border-2 border-line-control p-1.5 transition-[width,height,border-color] duration-(--duration-slow) ease-spring aria-pressed:h-64 aria-pressed:w-32 aria-pressed:border-tint motion-reduce:transition-none forced-colors:aria-pressed:border-[Highlight]"
          >
            <span className="relative block size-full overflow-hidden rounded-full">
              {/* Always the size of the open window, which crops it. It would flicker if it had to
                  be drawn again at every step of the way. */}
              <Grain
                {...art}
                picture="horizon"
                playOnHover
                className="absolute top-1/2 left-1/2 h-60 w-28 -translate-1/2"
              />
            </span>
          </button>
        ))}
      </div>
      <TileCaption isLive title={`ATL → ${list[open].place}`} line={line} />
    </Tile>
  );
}
