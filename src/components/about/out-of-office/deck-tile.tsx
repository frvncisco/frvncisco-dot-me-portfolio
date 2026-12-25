"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Shape } from "@/components/grain";
import { Icon } from "@/components/icons";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { rampFor } from "@/lib/grain/colors";
import { durations } from "@/lib/theme-colors";
import { cn } from "@/lib/utils";
import { JumpGame } from "./jump-game";
import { Tile, TileCaption } from "./tile";

const { title, line, links } = OUT_OF_OFFICE.games;
const SCREEN = { width: 0.5, height: 0.29 }; // as shares of the drawing's size
const SCREEN_COLOR = rampFor({ core: "dusk-indigo" }, "dark").dark;
const zoomTime = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : durations["duration-scene"];
const ZOOM = "duration-(--duration-scene) ease-scene motion-reduce:transition-none";

/** `opening` and `closing` last as long as the zoom. */
type Phase = "idle" | "opening" | "playing" | "closing";

// A press zooms into the console until its screen fills the tile, and a small game starts on it.
// It's one drawing at two sizes, so that it is sharp at both ends.
export function DeckTile() {
  const tile = useRef<HTMLDivElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [width, setWidth] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [best, setBest] = useState(0);
  const isUp = phase === "opening" || phase === "playing";

  useEffect(() => {
    if (!tile.current) return;
    const resize = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    resize.observe(tile.current);
    return () => {
      resize.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  function go(during: Phase, after: Phase, then?: () => void) {
    clearTimeout(timer.current);
    setPhase(during);
    timer.current = setTimeout(() => {
      setPhase(after);
      then?.();
    }, zoomTime());
  }
  const open = () => go("opening", "playing");
  const close = () => {
    start.current?.focus({ preventScroll: true });
    go("closing", "idle");
  };
  const onOver = useCallback((score: number) => setBest((last) => Math.max(last, score)), []);

  const small = Math.min(300, Math.round(width * 0.8));
  const large = Math.round(width * 1.7);

  return (
    <Tile
      ref={tile}
      tall
      onKeyDown={(event) => {
        if (isUp && event.key === "Escape") close();
      }}
    >
      <TileCaption
        title={title}
        line={line}
        links={links}
        isHidden={phase !== "idle"}
        className="transition-opacity duration-(--duration-enter) motion-reduce:transition-none"
      />
      {width > 0 && (
        <div
          style={{ width: small, height: small, "--zoom": large / small } as CSSProperties}
          className={cn(
            "pointer-events-none absolute left-1/2 -translate-1/2 transition-[scale,top]",
            ZOOM,
            isUp ? "top-[calc(50%-33px)] scale-(--zoom)" : "top-[calc(50%-30px)]",
          )}
        >
          <div
            className={cn(
              "relative size-full transition-[rotate,scale]",
              ZOOM,
              phase === "idle" && "group-hover/tile:scale-103 group-hover/tile:-rotate-2",
            )}
          >
            <Shape name="deck" core="dusk-indigo" size={small} playOnHover />
            <div
              style={{ width: large, height: large, scale: small / large }}
              className="absolute top-1/2 left-1/2 -translate-1/2"
            >
              <Shape
                name="deck"
                core="dusk-indigo"
                size={large}
                className={cn(
                  "transition-opacity delay-100 duration-(--duration-enter) motion-reduce:transition-none",
                  !isUp && "opacity-0",
                )}
              />
              {phase !== "idle" && (
                <div
                  style={{
                    width: large * SCREEN.width,
                    height: large * SCREEN.height,
                    background: SCREEN_COLOR,
                  }}
                  className={cn(
                    "absolute top-1/2 left-1/2 -translate-1/2 overflow-hidden rounded-md transition-opacity duration-(--duration-enter) motion-reduce:transition-none",
                    isUp ? "pointer-events-auto delay-300 starting:opacity-0" : "opacity-0",
                  )}
                >
                  <JumpGame
                    width={large * SCREEN.width}
                    isRunning={phase === "playing"}
                    onOver={onOver}
                  />
                </div>
              )}
            </div>
            <p
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-button-sm opacity-0 transition-opacity motion-reduce:transition-none",
                phase === "idle" &&
                  "group-hover/tile:opacity-100 group-has-[[data-start]:focus-visible]/tile:opacity-100 pointer-coarse:opacity-100",
              )}
            >
              <span className="pointer-coarse:hidden">Click to play</span>
              <span className="hidden pointer-coarse:inline">Tap to play</span>
            </p>
          </div>
        </div>
      )}
      <button
        ref={start}
        type="button"
        data-start
        aria-label="Play a small game on the Steam Deck"
        // Still there while the game is open, so that the focus has a place to come back to.
        aria-hidden={isUp || undefined}
        tabIndex={isUp ? -1 : undefined}
        onClick={open}
        className={cn(
          "absolute inset-0 cursor-pointer rounded-lg focus-visible:-outline-offset-2",
          isUp && "pointer-events-none",
        )}
      />
      <TileCaption
        title={best ? `Best: ${best}` : "Work can wait"}
        line={
          <>
            <span className="pointer-coarse:hidden">Click or press space to jump</span>
            <span className="hidden pointer-coarse:inline">Tap to jump</span>
          </>
        }
        isHidden={!isUp}
        className="transition-opacity duration-(--duration-enter) motion-reduce:transition-none"
      />
      {isUp && (
        <button
          type="button"
          aria-label="Close the game"
          onClick={close}
          className="absolute top-2 right-2 z-2 flex size-(--control-touch) cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover forced-colors:border"
        >
          <Icon name="close" />
        </button>
      )}
    </Tile>
  );
}
