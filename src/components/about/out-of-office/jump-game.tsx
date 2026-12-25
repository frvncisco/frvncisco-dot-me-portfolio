"use client";

import { useEffect, useRef, useState } from "react";
import { Shape } from "@/components/grain";
import { advance, BALL, jump, newGame, TOWER, type Game } from "@/lib/jump-game";

type JumpGameProps = {
  /** The width of the screen it runs on. */
  width: number;
  /** Waits until this is true. */
  isRunning: boolean;
  onOver: (score: number) => void;
};

// The ball jumps over towers: press, or use Space or Enter. Ends when it is scrolled out of view.
export function JumpGame({ width, isRunning, onOver }: JumpGameProps) {
  const screen = useRef<HTMLButtonElement>(null);
  const ball = useRef<HTMLSpanElement>(null);
  const towers = useRef<(HTMLSpanElement | null)[]>([]);
  const game = useRef<Game | null>(null);
  const [score, setScore] = useState(0);
  const [isOver, setIsOver] = useState(false);

  useEffect(() => screen.current?.focus({ preventScroll: true }), []);

  useEffect(() => {
    if (!isRunning || isOver || !screen.current) return;
    const current = (game.current = newGame(width));
    let request = 0;
    let last = performance.now();
    const end = () => {
      cancelAnimationFrame(request);
      setIsOver(true);
      onOver(current.score);
    };
    const frame = (now: number) => {
      advance(current, Math.min(0.033, (now - last) / 1000));
      last = now;
      if (ball.current) {
        ball.current.style.transform = `translate(${BALL.x}px, ${-current.height}px) rotate(${(now / 3) % 360}deg)`;
      }
      current.towers.forEach(({ x }, i) => {
        const tower = towers.current[i];
        if (tower) tower.style.transform = `translateX(${x}px)`;
      });
      setScore(current.score);
      if (current.isOver) end();
      else request = requestAnimationFrame(frame);
    };
    request = requestAnimationFrame(frame);
    const visibility = new IntersectionObserver((entries) => {
      if (!entries[entries.length - 1].isIntersecting) end();
    });
    visibility.observe(screen.current);
    return () => {
      cancelAnimationFrame(request);
      visibility.disconnect();
    };
  }, [isRunning, isOver, width, onOver]);

  function press() {
    if (!isRunning) return;
    if (!isOver) {
      if (game.current) jump(game.current);
      return;
    }
    setScore(0);
    setIsOver(false);
  }

  return (
    <button
      ref={screen}
      type="button"
      aria-label={isOver ? "Play again" : "Jump"}
      // On the way down, because waiting for the click would feel late.
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        press();
      }}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        if (!event.repeat) press();
      }}
      // A screen reader sends only a click, without a pointer.
      onClick={(event) => {
        if (event.detail === 0) press();
      }}
      className="absolute inset-0 size-full cursor-pointer touch-manipulation rounded-md font-heading text-tile-lead focus-visible:-outline-offset-2"
    >
      <span className="absolute top-2.5 right-3.5 tabular-nums">{score}</span>
      {isOver && <span className="absolute inset-x-0 top-1/3 z-1">One more try?</span>}
      <span
        ref={ball}
        className="absolute bottom-3 left-0"
        style={{ transform: `translateX(${BALL.x}px)` }}
      >
        <Shape name="ball" core="dusk-amber" size={BALL.size} />
      </span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          ref={(element) => {
            towers.current[i] = element;
          }}
          className="absolute bottom-2.75 left-0"
          style={{ transform: `translateX(${width + TOWER}px)` }}
        >
          <Shape name="tower" core="dusk-rose" accent="dusk-amber" size={TOWER} />
        </span>
      ))}
      <span className="absolute inset-x-0 bottom-3 h-0.5 bg-dusk-indigo" />
    </button>
  );
}
