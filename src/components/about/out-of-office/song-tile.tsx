"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Shape } from "@/components/grain";
import { OutLink } from "@/components/out-link";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { title, line, href, cover, coverAlt, links } = OUT_OF_OFFICE.song;

// The record slides out of its sleeve on hover. A press keeps it out and turning, and plays Apple's
// 30-second preview, streamed from Apple. Its terms ask for its badge and credit beside a
// preview, so those take the place of the title while it plays. Without a `previewUrl` it only turns.
export function SongTile({ previewUrl }: { previewUrl: string | null }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [isOn, setIsOn] = useState(false);

  function toggle() {
    const player = audio.current;
    if (isOn) player?.pause();
    else if (player) {
      player.currentTime = 0;
      player.play().catch(() => setIsOn(false));
    }
    setIsOn(!isOn);
  }

  const isPlaying = isOn && previewUrl !== null;
  const slide =
    "transition-transform duration-(--duration-slow) ease-spring motion-reduce:transition-none";
  return (
    <Tile tall>
      {previewUrl && (
        <audio ref={audio} src={previewUrl} preload="none" onEnded={() => setIsOn(false)} />
      )}
      <div className="absolute inset-x-4 top-4 bottom-26 flex items-center justify-center @max-[21rem]:scale-86">
        <button
          type="button"
          aria-pressed={isOn}
          aria-label={previewUrl ? "Play a preview of the song" : "Spin the record"}
          onClick={toggle}
          data-on={isOn || undefined}
          className={cn(
            "group/record relative h-50 w-72 shrink-0 translate-x-4 cursor-pointer rounded-md hover:translate-x-0 data-on:translate-x-0",
            slide,
          )}
        >
          <span
            className={cn(
              "absolute top-2 left-18 flex size-46 items-center justify-center rounded-full bg-bg-deep group-hover/record:translate-x-13 group-data-on/record:translate-x-13",
              slide,
            )}
          >
            <span className="relative flex animate-spin items-center justify-center [animation-duration:3.2s] paused group-hover/record:running group-data-on/record:running motion-reduce:animate-none">
              <Shape name="wheel" core="tint" accent="tint-2" size={176} />
              <Image
                src={cover}
                alt=""
                width={52}
                height={52}
                className="absolute size-13 rounded-full border-4 border-bg-deep object-cover object-[62%_38%]"
              />
            </span>
            <span className="absolute inset-0 rounded-full record-gloss" />
          </span>
          <Image
            src={cover}
            alt={coverAlt}
            width={200}
            height={200}
            className={cn(
              "absolute top-0 left-0 size-50 rounded-md art-shadow group-hover/record:-translate-x-5 group-hover/record:-rotate-3 group-data-on/record:-translate-x-5 group-data-on/record:-rotate-3",
              slide,
            )}
          />
        </button>
      </div>
      <TileCaption
        title={
          isPlaying ? (
            <OutLink
              href={href}
              aria-label={`Listen to ${title} on Apple Music`}
              className="mb-1 flex h-(--control-touch) w-fit items-center rounded-md"
            >
              {/* Apple's own file: don't restyle it. */}
              <Image src="/apple-music-badge.svg" alt="" width={141} height={41} unoptimized />
            </OutLink>
          ) : (
            <OutLink
              href={href}
              className="rounded-sm py-2 underline decoration-1 underline-offset-4"
            >
              {title}
            </OutLink>
          )
        }
        line={isPlaying ? "Preview courtesy of iTunes" : line}
        links={links}
      />
    </Tile>
  );
}
