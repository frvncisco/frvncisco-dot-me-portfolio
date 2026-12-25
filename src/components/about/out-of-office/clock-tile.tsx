"use client";

import { useSyncExternalStore } from "react";
import { Shape } from "@/components/grain";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { Tile } from "./tile";

const { line, timeZone } = OUT_OF_OFFICE.clock;
const format = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone });

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 5000);
  return () => clearInterval(timer);
}

// The real time in Atlanta, beside three of its towers. The server can't know when the page will be
// read, so the time comes in with the script.
export function ClockTile() {
  const now = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => null,
  );
  const [time, half] = now?.split(/\s/) ?? [];
  return (
    // Two rows when the grid has two columns, or it would leave a gap there: a taller city, with the
    // words above it.
    <Tile className="md:max-lg:row-span-2">
      <div className="absolute inset-0 origin-bottom-right md:max-lg:scale-115! @max-[23rem]:scale-92 @max-[21rem]:scale-80 @max-[19rem]:translate-x-2">
        <Shape
          name="drumtop"
          core="dusk-indigo"
          size={150}
          playOnHover
          className="absolute -right-8 bottom-0"
        />
        <Shape
          name="spire"
          core="dusk-indigo"
          size={112}
          playOnHover
          className="absolute right-28 bottom-0"
        />
        <Shape
          name="plaza"
          core="dusk-rose"
          size={172}
          playOnHover
          className="absolute right-6 bottom-0"
        />
      </div>
      {/* The words come first on screen and the time second to a screen reader, as one sentence. */}
      <h3 className="absolute bottom-4 left-4 flex flex-col-reverse md:max-lg:top-4 md:max-lg:bottom-auto @max-[14rem]:top-4 @max-[14rem]:bottom-auto">
        <span className="text-small font-normal text-muted-foreground">{line}</span>{" "}
        <span className="flex min-h-12 items-baseline gap-1">
          <span className="font-heading text-tile-figure tabular-nums @max-[21rem]:text-h2">
            {time}
          </span>{" "}
          <span className="text-small font-normal text-muted-foreground">{half}</span>
        </span>
      </h3>
    </Tile>
  );
}
