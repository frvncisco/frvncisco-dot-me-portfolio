import { smoothstep } from "./ramp.ts";

// The pictures, copied from Nightframe's patterns. Each is a shade from 0 to 1 for every point, in
// CSS pixels, and repeats exactly after LOOP seconds.

export const LOOP = 20;

export type Shade = (x: number, y: number) => number;
export type Box = { width: number; height: number };
/** Where the picture is centered, as a share of the box. */
export type Center = readonly [x: number, y: number];
type Picture = {
  shadeAt: (time: number, box: Box, center: Center) => Shade;
  /** How fast it starts. At 1, one loop would take LOOP seconds. */
  pace: number;
  /** The second in the loop that makes the best still. */
  still: number;
};

const TURN = Math.PI * 2;
const RING = 152;
const TILT = -0.5;

// Tilted rings that spread out: each has one hard edge and one grainy fade, and they dim with
// distance. The first 2% of a ring is blended, so the hard edge isn't jagged.
const eclipse: Picture = {
  pace: 0.65,
  still: 6,
  shadeAt: (time, { width, height }, [cx, cy]) => {
    const cos = Math.cos(TILT);
    const sin = Math.sin(TILT);
    return (x, y) => {
      const dx = x - width * cx;
      const dy = y - height * cy;
      const along = (dx * cos - dy * sin) / 1.45;
      const across = dx * sin + dy * cos;
      const ring = Math.sqrt(along * along + across * across) / RING;
      const phase = ring - time / LOOP;
      const light = 1 - (phase - Math.floor(phase));
      return (
        (0.05 + 0.95 * light * light * smoothstep(0, 0.02, 1 - light)) *
        (1 - 0.45 * smoothstep(1.2, 4.6, ring))
      );
    };
  },
};

// A dark curve with light rising behind it.
const horizon: Picture = {
  pace: 1,
  still: 6,
  shadeAt: (time, { width, height }, [cx, cy]) => {
    const sway = 0.1 * Math.sin((TURN * time) / LOOP);
    const radius = Math.max(width * 0.62, height * 0.8);
    return (x, y) => {
      const dx = x - width * cx;
      const dy = y - height * cy - radius;
      const above = Math.sqrt(dx * dx + dy * dy) - radius;
      const side = dx / radius - sway;
      const glow = Math.exp(-side * side * 2.2);
      return above < 0
        ? 0.04 + 0.1 * glow * Math.exp(above / (height * 0.12))
        : 0.05 + 0.93 * glow * Math.exp(-above / (height * 0.2));
    };
  },
};

export const PICTURES = { eclipse, horizon };
export type PictureName = keyof typeof PICTURES;

/** A moving picture plays once: it slows down for this many seconds, then rests on its still. */
export const SETTLE = 15;

/** The moment to show after `elapsed` seconds of movement. */
export function settle({ pace, still }: Pick<Picture, "pace" | "still">, elapsed: number) {
  const left = Math.max(0, 1 - elapsed / SETTLE);
  return still - ((pace * SETTLE) / 2) * left * left;
}

/**
 * Where the words sit. `corner` dims the lower left, for a tall picture. `band` is for a short one:
 * its light fades sideways, and on phones, where the words sit under the light, downward.
 */
export type Quiet = "corner" | "band";
/** The words' box, measured from the picture's top left corner. */
export type Words = { right: number; top: number };

const PHONE = 768;

/** How much of the picture shows at each point: 1 is all of it, 0.14 is behind the words. */
export function quietMask(quiet: Quiet, { width, height }: Box, words: Words): Shade {
  const phone = width < PHONE;
  const right = words.right + 16;
  const top = Math.max(0, words.top - 16);
  if (quiet === "band") {
    if (phone) return (_, y) => 1 - 0.86 * smoothstep(top * 0.62, top + 16, y);
    const from = Math.max(right - 60, width * 0.466);
    const to = Math.max(width * 0.86, from + 240);
    return (x) => 0.14 + 0.86 * smoothstep(from, to, x);
  }
  const down = (y: number) => 0.86 * smoothstep(top - height * 0.2, top, y);
  // On phones the words run the whole width, so there is no side to keep lit.
  if (phone) return (_, y) => 1 - down(y);
  const side = Math.max(width * 0.583, right);
  return (x, y) => 1 - down(y) * (1 - smoothstep(side, side + width * 0.234, x));
}

/** The same for a nav lying over the top of the picture, by the nav's height. */
export const navMask =
  (height: number): Shade =>
  (_, y) =>
    0.16 + 0.84 * smoothstep(height * 0.55, height * 2.1, y);
