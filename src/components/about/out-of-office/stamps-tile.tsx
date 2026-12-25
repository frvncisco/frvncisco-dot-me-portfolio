"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Shape } from "@/components/grain";
import { Icon } from "@/components/icons";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { scatter } from "@/lib/scatter";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { title, line, list } = OUT_OF_OFFICE.stamps;

/** `kind` is its place in the list. The spot is in percent of the tile. The id sets its angle. */
type Print = { id: number; kind: number; x: number; y: number };
type Sheet = { start: Print[]; prints: Print[]; nextId: number };

// Like the icon links of the other tiles.
const BUTTON =
  "flex size-(--control-touch) cursor-pointer items-center justify-center rounded-md bg-surface-2 transition-colors hover:bg-surface-3 aria-disabled:cursor-default aria-disabled:text-disabled-foreground aria-disabled:hover:bg-surface-2 motion-reduce:transition-none forced-colors:border forced-colors:aria-disabled:text-[GrayText]";
const START_COUNT = 6; // fewer on a phone, where not all of them fit
const MOST = 18; // then the oldest goes

const kindOf = (id: number) => id % list.length;
// Smaller on a tile narrower than 500px, so that a phone's sheet isn't full from the start.
const scaleAt = (width: number) => Math.min(1, width / 500);

// A random set of stamps, no two alike, clear of the words and the buttons.
function newSheet({ width, height }: DOMRectReadOnly, firstId: number): Sheet {
  const kinds = list
    .map((_, kind) => ({ kind, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .slice(0, START_COUNT)
    .map(({ kind }) => kind);
  const words = { left: 0, top: height - 84, right: 160, bottom: height };
  const buttons = { left: width - 116, top: height - 68, right: width, bottom: height };
  const start = scatter(
    kinds.map((kind) => list[kind].size * scaleAt(width)),
    { width, height },
    [words, buttons],
  ).map(({ index, x, y }) => ({ id: firstId + index, kind: kinds[index], x, y }));
  return { start, prints: start, nextId: firstId + START_COUNT };
}

function StampPrint({ id, kind, x, y, isNext = false }: Print & { isNext?: boolean }) {
  const { shape, colors, size } = list[kind];
  const side = `min(${size}px, ${size / 5}cqw)`; // scaleAt, in CSS
  return (
    <div
      className="pointer-events-none absolute size-0"
      style={{ left: `${x}%`, top: `${y}%`, rotate: `${((id * 47) % 36) - 18}deg` }}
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

// A sheet to stamp on, with a few random stamps from the start. The next stamp follows the mouse,
// and a press leaves it there. Shuffle makes a new sheet, and Reset takes away what was added.
export function StampsTile() {
  const tile = useRef<HTMLDivElement>(null);
  const [sheet, setSheet] = useState<Sheet>({ start: [], prints: [], nextId: 0 });
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [news, setNews] = useState(""); // for screen readers
  const { start, prints, nextId } = sheet;
  const isChanged = prints !== start;

  // The first stamps wait for the browser: they are random, and need the size of the tile.
  useEffect(() => {
    if (!tile.current) return;
    const size = new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width) return;
      size.disconnect();
      setSheet(newSheet(entry.contentRect, 0));
    });
    size.observe(tile.current);
    return () => size.disconnect();
  }, []);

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
    const added = [...prints, { id: nextId, kind: kindOf(nextId), ...place }].slice(-MOST);
    setSheet({ start, prints: added, nextId: nextId + 1 });
    setNews(`Stamps on the sheet: ${added.length}`);
  };
  const shuffle = () => {
    if (!tile.current) return;
    setSheet(newSheet(tile.current.getBoundingClientRect(), nextId));
    setNews("New stamps on the sheet");
  };
  const reset = () => {
    if (!isChanged) return;
    setSheet({ start, prints: start, nextId });
    setNews("Your stamps are gone");
  };

  return (
    <Tile ref={tile} wide tall>
      {prints.map((print) => (
        <StampPrint key={print.id} {...print} />
      ))}
      <div className="absolute inset-0 caption-veil" />
      {pointer && (
        <StampPrint key={`next-${nextId}`} id={nextId} kind={kindOf(nextId)} {...pointer} isNext />
      )}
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
        {news}
      </p>
      <div className="absolute right-4 bottom-4 z-1 flex gap-2">
        <button
          type="button"
          aria-label="Shuffle"
          title="Shuffle"
          onClick={shuffle}
          className={BUTTON}
        >
          <Icon name="shuffle" />
        </button>
        {/* Not `disabled`, which would drop the keyboard focus after a press. */}
        <button
          type="button"
          aria-label="Reset"
          title="Reset"
          aria-disabled={!isChanged}
          onClick={reset}
          className={BUTTON}
        >
          <Icon name="reset" />
        </button>
      </div>
    </Tile>
  );
}
