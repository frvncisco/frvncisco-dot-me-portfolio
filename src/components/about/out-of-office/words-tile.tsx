"use client";

import { useState } from "react";
import { Shape } from "@/components/grain";
import { OUT_OF_OFFICE, type Word } from "@/data/out-of-office";
import type { ShapeName } from "@/lib/grain/shapes";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { words } = OUT_OF_OFFICE;

// Every picture is larger than the tile and runs off its edges. Where each sits, and how it moves
// a little on hover.
const PLACES: Partial<Record<ShapeName, { size: number; className: string }>> = {
  palm: { size: 290, className: "-top-5.5 -right-6 group-hover/tile:scale-105" },
  plantain: {
    size: 290,
    className: "top-1/2 right-0 -translate-y-1/2 -rotate-14 group-hover/tile:scale-105",
  },
  tambora: {
    size: 240,
    className: "top-1/2 -right-1.5 -translate-y-1/2 group-hover/tile:scale-105",
  },
  larimar: {
    size: 250,
    className: "top-1/2 -right-1.5 -translate-y-1/2 group-hover/tile:scale-105",
  },
};
const DOMINO = 230;
const move =
  "absolute transition-transform duration-(--duration-slow) ease-spring motion-reduce:transition-none";

function Picture({ shape, colors, behind }: Word) {
  const place = PLACES[shape];
  if (place) {
    return (
      <Shape
        name={shape}
        {...colors}
        size={place.size}
        playOnHover
        className={cn(move, place.className)}
      />
    );
  }
  return (
    <>
      {behind && (
        <Shape
          name={behind.shape}
          {...behind.colors}
          size={DOMINO}
          playOnHover
          className={cn(
            move,
            "top-1/2 right-0 translate-x-7 translate-y-[calc(-50%-4px)] rotate-14 group-hover/tile:rotate-20",
          )}
        />
      )}
      <Shape
        name={shape}
        {...colors}
        size={DOMINO}
        playOnHover
        className={cn(
          move,
          "top-1/2 right-0 -translate-x-19.5 translate-y-[calc(-50%+16px)] -rotate-10 group-hover/tile:-rotate-15",
        )}
      />
    </>
  );
}

// Dominican things. Each press shows the next picture and its word.
export function WordsTile() {
  const [step, setStep] = useState(0);
  const { word, lang, ...picture } = words[step % words.length];
  return (
    <Tile>
      <div
        key={step}
        className={cn(
          "absolute inset-0 translate-x-4 @max-[21rem]:translate-x-19",
          picture.behind && "@max-[23rem]:translate-x-10 @max-[21rem]:translate-x-19",
        )}
      >
        <div className={cn("absolute inset-0", step > 0 && "animate-pop-in")}>
          <Picture word={word} {...picture} />
        </div>
      </div>
      <button
        type="button"
        aria-label="Next Dominican word"
        onClick={() => setStep(step + 1)}
        className="absolute inset-0 cursor-pointer rounded-lg focus-visible:-outline-offset-2"
      />
      <TileCaption isLive title={<span lang={lang}>{word}</span>} />
    </Tile>
  );
}
