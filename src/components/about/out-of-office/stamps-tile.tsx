"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Shape } from "@/components/grain";
import { Icon } from "@/components/icons";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { scatter, trail } from "@/lib/scatter";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { title, line, mouseLine, list } = OUT_OF_OFFICE.stamps;

/** `kind` is its place in the list. The spot is in percent of the tile. The id sets its angle. */
type Print = { id: number; kind: number; x: number; y: number; scale: number };
/** `brush` is where the last stamp of a drag went, in pixels. */
type Sheet = { start: Print[]; prints: Print[]; nextId: number; brush?: { x: number; y: number } };

const SIZES = [
  { label: "Small", scale: 0.55, dot: "size-2" },
  { label: "Medium", scale: 1, dot: "size-3.5" },
  { label: "Large", scale: 1.5, dot: "size-5" },
];

// Like the icon links of the other tiles.
const BUTTON =
  "flex size-(--control-touch) cursor-pointer items-center justify-center rounded-md bg-surface-2 transition-colors hover:bg-surface-3 aria-disabled:cursor-default aria-disabled:text-disabled-foreground aria-disabled:hover:bg-surface-2 motion-reduce:transition-none forced-colors:border forced-colors:aria-disabled:text-[GrayText]";
const START_COUNT = 6; // fewer on a phone, where not all of them fit
const MOST = 60; // then the oldest goes

const kindOf = (id: number) => id % list.length;
// Smaller on a tile narrower than 500px, so that a phone's sheet isn't full from the start.
const scaleAt = (width: number) => Math.min(1, width / 500);

// Leaves one more stamp, in the size of the brush.
function addStamp(sheet: Sheet, place: { x: number; y: number }, scale: number): Sheet {
  const { prints, nextId } = sheet;
  const print = { id: nextId, kind: kindOf(nextId), scale, ...place };
  return { ...sheet, prints: [...prints, print].slice(-MOST), nextId: nextId + 1 };
}

// A random set of stamps, no two alike, clear of the words and the buttons.
function newSheet(tile: HTMLElement, tools: HTMLElement, firstId: number): Sheet {
  const { clientWidth: width, clientHeight: height } = tile;
  const kinds = list
    .map((_, kind) => ({ kind, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .slice(0, START_COUNT)
    .map(({ kind }) => kind);
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const words = { left: 0, top: height - 5.25 * rem, right: 11 * rem, bottom: height };
  const buttons = {
    left: tools.offsetLeft,
    top: tools.offsetTop,
    right: width,
    bottom: tools.offsetTop + tools.offsetHeight,
  };
  const start = scatter(
    kinds.map((kind) => list[kind].size * scaleAt(width)),
    { width, height },
    [words, buttons],
  ).map(({ index, x, y }) => ({ id: firstId + index, kind: kinds[index], x, y, scale: 1 }));
  return { start, prints: start, nextId: firstId + START_COUNT };
}

function StampPrint({ id, kind, x, y, scale, isNext = false }: Print & { isNext?: boolean }) {
  const { shape, colors } = list[kind];
  const size = list[kind].size * scale;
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
// a press leaves it there, and a drag leaves a trail of them. Shuffle makes a new sheet, and Reset takes away what was added.
export function StampsTile() {
  const tile = useRef<HTMLDivElement>(null);
  const tools = useRef<HTMLDivElement>(null);
  const wasMouse = useRef(false); // the press that a click ends has already left its stamp
  const [sheet, setSheet] = useState<Sheet>({ start: [], prints: [], nextId: 0 });
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [scale, setScale] = useState(1);
  const [news, setNews] = useState(""); // for screen readers
  const { start, prints, nextId } = sheet;
  const isChanged = prints !== start;

  // The first stamps wait for the browser: they are random, and need the size of the tile.
  useEffect(() => {
    const [box, buttons] = [tile.current, tools.current];
    if (!box || !buttons) return;
    const size = new ResizeObserver(() => {
      if (!box.clientWidth) return;
      size.disconnect();
      setSheet(newSheet(box, buttons, 0));
    });
    size.observe(box);
    return () => size.disconnect();
  }, []);

  const pointOf = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const [x, y] = [clientX - left, clientY - top];
    return {
      point: { x, y },
      place: { x: (x / width) * 100, y: (y / height) * 100 },
      width,
      height,
    };
  };
  const startDrag = (event: PointerEvent<HTMLElement>) => {
    wasMouse.current = event.pointerType === "mouse";
    if (!wasMouse.current || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const { point, place } = pointOf(event);
    setSheet((sheet) => ({ ...addStamp(sheet, place, scale), brush: point }));
  };
  const follow = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return setPointer(null);
    const { point, place, width, height } = pointOf(event);
    setPointer(place);
    if (!sheet.brush) return;
    setSheet((sheet) => {
      if (!sheet.brush) return sheet;
      // Close enough to overlap a little. The stamps take turns, so each has its own gap.
      const gapAt = (n: number) =>
        list[kindOf(sheet.nextId + n)].size * scale * scaleAt(width) * 0.8;
      const points = trail(sheet.brush, point, gapAt);
      if (points.length === 0) return sheet;
      const added = points
        .map(({ x, y }) => ({ x: (x / width) * 100, y: (y / height) * 100 }))
        .reduce(
          (sheet, place) =>
            Math.min(place.x, place.y) < 0 || Math.max(place.x, place.y) > 100
              ? sheet
              : addStamp(sheet, place, scale),
          sheet,
        );
      return { ...added, brush: points[points.length - 1] };
    });
  };
  const endDrag = () => {
    if (!sheet.brush) return;
    setSheet((sheet) => ({ ...sheet, brush: undefined }));
    setNews(`Stamps on the sheet: ${prints.length}`);
  };
  // For touch and the keyboard. A finger that moves scrolls the page.
  const press = (event: React.MouseEvent) => {
    if (event.detail && wasMouse.current) return;
    // The keyboard has no place to press, so it gets one at random.
    const place = event.detail
      ? pointOf(event).place
      : { x: 20 + Math.random() * 70, y: 15 + Math.random() * 60 };
    setSheet((sheet) => addStamp(sheet, place, scale));
    setNews(`Stamps on the sheet: ${Math.min(MOST, prints.length + 1)}`);
  };
  const shuffle = () => {
    if (!tile.current || !tools.current) return;
    setSheet(newSheet(tile.current, tools.current, nextId));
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
        <StampPrint
          key={`next-${nextId}`}
          id={nextId}
          kind={kindOf(nextId)}
          scale={scale}
          {...pointer}
          isNext
        />
      )}
      <button
        type="button"
        aria-label={title}
        onPointerDown={startDrag}
        onPointerMove={follow}
        onPointerUp={endDrag}
        onLostPointerCapture={endDrag}
        onPointerLeave={() => setPointer(null)}
        onClick={press}
        className={cn(
          "absolute inset-0 rounded-lg focus-visible:-outline-offset-2",
          pointer ? "cursor-none" : "cursor-pointer",
        )}
      />
      <TileCaption
        title={title}
        line={
          <>
            <span className="@max-[21rem]:hidden pointer-coarse:hidden">{mouseLine}</span>
            <span className="hidden @max-[21rem]:inline pointer-coarse:inline">{line}</span>
          </>
        }
      />
      <p aria-live="polite" className="sr-only">
        {news}
      </p>
      <div
        ref={tools}
        className="absolute right-4 bottom-4 z-1 flex justify-end gap-2 @max-[30rem]:w-min @max-[30rem]:flex-wrap @max-[14rem]:top-4 @max-[14rem]:bottom-auto"
      >
        <div
          role="group"
          aria-label="Stamp size"
          className="flex rounded-md bg-surface-2 [--spacing:4px] forced-colors:border"
        >
          {SIZES.map((size) => (
            <button
              key={size.label}
              type="button"
              aria-label={size.label}
              title={size.label}
              aria-pressed={size.scale === scale}
              onClick={() => setScale(size.scale)}
              className="flex size-(--control-touch) cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-surface-3 aria-pressed:bg-tint aria-pressed:text-primary-foreground motion-reduce:transition-none forced-colors:aria-pressed:outline-2 forced-colors:aria-pressed:-outline-offset-2 forced-colors:aria-pressed:outline-[Highlight]"
            >
              <span
                className={cn("rounded-full bg-current forced-colors:bg-[ButtonText]", size.dot)}
              />
            </button>
          ))}
        </div>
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
