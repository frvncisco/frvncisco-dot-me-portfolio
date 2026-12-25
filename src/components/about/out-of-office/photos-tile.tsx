"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Grain } from "@/components/grain";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { Tile, TileCaption } from "./tile";

const { title, list } = OUT_OF_OFFICE.photos;
const COUNT = list.length;

// Photos in a fan. A press brings a photo to the front; a press on the front one shows the next.
export function PhotosTile() {
  const [front, setFront] = useState(Math.floor(COUNT / 2));
  // How many places a photo is from the front, the short way round.
  const placeOf = (index: number) => {
    const half = Math.floor(COUNT / 2);
    return ((index - front + COUNT + half) % COUNT) - half;
  };

  return (
    <Tile wide tall className="[--fan:62%] [--turn:4deg] hover:[--fan:68%] hover:[--turn:5deg]">
      <TileCaption
        isLead
        isLive
        title={title}
        line={`${list[front].place} · ${front + 1}/${COUNT}`}
      />
      <div
        role="group"
        aria-label="Photos"
        className="absolute inset-x-0 top-0 bottom-19 isolate @max-[21rem]:bottom-26 @max-[14rem]:bottom-40 @min-[36rem]:bottom-16"
      >
        {list.map(({ place, src, alt, art }, index) => {
          const offset = placeOf(index);
          return (
            <button
              key={index}
              type="button"
              aria-label={`Photo ${index + 1} of ${COUNT}${alt ? `: ${alt}` : ""}`}
              aria-pressed={offset === 0}
              title={src ? place : undefined}
              onClick={() => setFront(offset === 0 ? (index + 1) % COUNT : index)}
              style={
                {
                  "--offset": offset,
                  "--far": Math.abs(offset),
                  zIndex: COUNT - Math.abs(offset),
                } as CSSProperties
              }
              className="absolute top-6 bottom-2 left-1/2 w-[min(15rem,46cqw)] -translate-x-1/2 transform-[translateX(calc(var(--offset)*var(--fan)))_rotate(calc(var(--offset)*var(--turn)))_scale(calc(1-var(--far)*0.09))] cursor-pointer overflow-hidden rounded-lg art-shadow transition-transform duration-(--duration-slow) ease-spring focus-visible:z-10! motion-reduce:transition-none"
            >
              {src ? (
                <Image src={src} alt="" fill sizes="240px" className="object-cover" />
              ) : (
                <Grain {...art} playOnHover />
              )}
            </button>
          );
        })}
      </div>
    </Tile>
  );
}
