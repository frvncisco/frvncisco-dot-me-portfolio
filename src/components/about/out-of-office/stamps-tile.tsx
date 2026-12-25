"use client";

import { useState, type PointerEvent } from "react";
import { Shape } from "@/components/grain";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { title, line, list } = OUT_OF_OFFICE.stamps;

/** The count picks its shape and its angle. The place is in percent of the tile. */
type Print = { count: number; x: number; y: number };

// Spread over the whole sheet, clear of the words at the lower left.
const START: Print[] = [
  { count: 0, x: 14, y: 28 },
  { count: 1, x: 86, y: 40 },
  { count: 2, x: 38, y: 52 },
  { count: 3, x: 58, y: 14 },
  { count: 4, x: 70, y: 80 },
];
const MOST = 18; // then the oldest goes

function StampPrint({ count, x, y, isNext = false }: Print & { isNext?: boolean }) {
  const { shape, colors, size } = list[count % list.length];
  // Smaller on a tile narrower than 500px, so that a phone's sheet isn't full from the start.
  const side = `min(${size}px, ${size / 5}cqw)`;
  return (
    <div
      className="pointer-events-none absolute size-0"
      style={{ left: `${x}%`, top: `${y}%`, rotate: `${((count * 47) % 36) - 18}deg` }}
    >
      <div
        className={cn("absolute -translate-1/2", isNext && "opacity-40")}
        style={{ width: side, height: side }}
      >
        <Shape name={shape} {...colors} className={isNext ? undefined : "animate-stamp-in"} />
      </div>
    </div>
  );
}

// A sheet to stamp on. The next stamp follows the mouse, and a press leaves it there.
export function StampsTile() {
  const [prints, setPrints] = useState(START);
  const [count, setCount] = useState(START.length);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  const placeOf = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const box = currentTarget.getBoundingClientRect();
    return {
      x: ((clientX - box.left) / box.width) * 100,
      y: ((clientY - box.top) / box.height) * 100,
    };
  };
  const follow = (event: PointerEvent) =>
    setPointer(event.pointerType === "mouse" ? placeOf(event) : null);
  const leaveStamp = (event: React.MouseEvent) => {
    // The keyboard has no place to press, so it gets one at random.
    const place = event.detail
      ? placeOf(event)
      : { x: 20 + Math.random() * 70, y: 15 + Math.random() * 60 };
    setPrints([...prints, { count, ...place }].slice(-MOST));
    setCount(count + 1);
  };

  return (
    <Tile wide tall>
      {prints.map((print) => (
        <StampPrint key={print.count} {...print} />
      ))}
      <div className="absolute inset-0 caption-veil" />
      {pointer && <StampPrint key={`next-${count}`} count={count} {...pointer} isNext />}
      <button
        type="button"
        aria-label={title}
        onPointerMove={follow}
        onPointerLeave={() => setPointer(null)}
        onClick={leaveStamp}
        className={cn(
          "absolute inset-0 rounded-lg focus-visible:-outline-offset-2",
          pointer ? "cursor-none" : "cursor-pointer",
        )}
      />
      <TileCaption title={title} line={line} />
      <p aria-live="polite" className="sr-only">
        {count > START.length && `Stamps on the sheet: ${prints.length}`}
      </p>
      {count > START.length && (
        <button
          type="button"
          onClick={() => setPrints([])}
          className="absolute right-4 bottom-4 z-1 min-h-(--control-touch) cursor-pointer rounded-md bg-surface-2 px-4 text-button-sm transition-colors hover:bg-surface-3 motion-reduce:transition-none forced-colors:border"
        >
          Wipe clean
        </button>
      )}
    </Tile>
  );
}
