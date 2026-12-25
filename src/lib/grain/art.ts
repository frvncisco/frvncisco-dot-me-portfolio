import { clamp, smoothstep } from "./ramp.ts";

// The pictures, copied from Nightframe's patterns. Each is a shade from 0 to 1 for every point, in
// CSS pixels, and repeats exactly after LOOP seconds.

export const LOOP = 20;

export type Shade = (x: number, y: number) => number;
export type Box = { width: number; height: number };
/** Where the picture is centered, as a share of the box. */
export type Center = readonly [x: number, y: number];
type Picture = {
  /** Sets the picture up for a size, then gives its shades at any moment. */
  prepare: (box: Box, center: Center) => (time: number) => Shade;
  /** How fast it starts when it plays. At 1, one loop would take LOOP seconds. */
  pace: number;
  /** The second in the loop that makes the best still. */
  still: number;
};

const TURN = Math.PI * 2;
const fraction = (value: number) => value - Math.floor(value);
const RING = 152;
const TILT = -0.5;

// Tilted rings that spread out: each has one hard edge and one grainy fade, and they dim with
// distance. The first 2% of a ring is blended, so the hard edge isn't jagged.
const eclipse: Picture = {
  pace: 0.65,
  still: 6,
  prepare: ({ width, height }, [cx, cy]) => {
    const cos = Math.cos(TILT);
    const sin = Math.sin(TILT);
    return (time) => (x, y) => {
      const dx = x - width * cx;
      const dy = y - height * cy;
      const along = (dx * cos - dy * sin) / 1.45;
      const across = dx * sin + dy * cos;
      const ring = Math.sqrt(along * along + across * across) / RING;
      const light = 1 - fraction(ring - time / LOOP);
      return (
        (0.05 + 0.95 * light * light * smoothstep(0, 0.02, 1 - light)) *
        (1 - 0.45 * smoothstep(1.2, 4.6, ring))
      );
    };
  },
};

// A dark curve with light rising behind it.
const horizon: Picture = {
  pace: 0.65,
  still: 6,
  prepare: ({ width, height }, [cx, cy]) => {
    const radius = Math.max(width * 0.62, height * 0.8);
    return (time) => {
      const sway = 0.1 * Math.sin((TURN * time) / LOOP);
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
    };
  },
};

// A band of light across a metal surface, with a second, thinner glint near its far edge.
const metal = (at: number, center: number) => {
  const band = (at - center) / 0.34;
  const glint = (at - 0.92) / 0.2;
  return 0.05 + 0.9 * Math.exp(-band * band) + 0.28 * Math.exp(-glint * glint);
};

// Diagonal light, like brushed metal.
const sheen: Picture = {
  pace: 0.65,
  still: 6,
  prepare:
    ({ width, height }, [cx, cy]) =>
    (time) =>
    (x, y) => {
      const dx = x - width * (cx - 0.5);
      const dy = y - height * (cy - 0.5);
      const along = (dy * 0.9 + dx * 0.45) / (height * 0.46) - time / LOOP;
      const across = (dx * 0.9 - dy * 0.45) / (width * 1.3);
      return metal(fraction(along) * 2 - 1, -0.25) * (0.62 + 0.38 * Math.cos(TURN * across - 0.9));
    },
};

// Light around a point, which falls off softly in every direction. At a size of 1 it reaches half the
// length of the box.
const glowOf = (size: number): Picture => ({
  pace: 0.65,
  still: 6,
  prepare: ({ width, height }, [cx, cy]) => {
    const reach = (Math.max(width, height) / 2) * size;
    return (time) => {
      const turn = (TURN * time) / LOOP;
      const lightX = width * (cx + 0.06 * Math.cos(turn));
      const lightY = height * (cy + 0.08 * Math.sin(turn));
      return (x, y) => {
        const dx = (x - lightX) / reach;
        const dy = (y - lightY) / reach;
        return 0.04 + 0.94 * Math.exp(-(dx * dx + dy * dy) * 2.6);
      };
    };
  },
});

const UNIT = 120;

const RIBBON = UNIT * 2.5; // from one wavy ribbon to the next
const WAVE = UNIT * 4; // one wave from top to bottom
const DISC = UNIT * 0.82;

// Wavy ribbons in mirrored pairs, with a disc in each opening between them.
const current: Picture = {
  pace: 0.65,
  still: 6,
  prepare: () => (time) => (x, y) => {
    const down = y / WAVE + time / LOOP;
    const ribbon = Math.floor(x / RIBBON);
    const side = ribbon & 1 ? -1 : 1;
    const middle = (ribbon + 0.5) * RIBBON + side * Math.cos(TURN * down) * UNIT * 0.42;
    const across = (x - middle) / (UNIT * 0.62);
    if (across > -1 && across < 1) {
      const fade = (1 - across) / 2;
      return 0.05 + 0.9 * fade * fade;
    }
    const gap = Math.round(x / RIBBON);
    const turn = down - (gap & 1 ? 0.5 : 0);
    const dx = x - gap * RIBBON;
    const dy = (turn - Math.round(turn)) * WAVE;
    if (dx * dx + dy * dy < DISC * DISC) {
      const fade = clamp(0.5 - dy / (DISC * 2));
      return 0.06 + 0.9 * fade * fade;
    }
    return 0.04;
  },
};

const GROWTH = Math.log(1.7); // each ring of petals is 1.7 times the size of the one inside it
const CORE = UNIT * 0.26;
const FIRST = UNIT * 0.42;

// One flower whose rings of petals open outward.
const bloom: Picture = {
  pace: 0.2,
  still: 6,
  prepare: ({ width, height }, [cx, cy]) => {
    // Angles and logarithms cost too much for every frame, so whole pixels keep theirs. A row is
    // worked out when it's first drawn, which spreads the cost.
    const columns = Math.ceil(width);
    const known = new Uint8Array(Math.ceil(height));
    const table = new Float32Array(columns * known.length * 3);
    const point = new Float32Array(3);
    // Distance as a logarithm, then the petal shape of the even and the odd rings.
    const write = (target: Float32Array, at: number, x: number, y: number) => {
      const dx = x - width * cx;
      const dy = y - height * cy;
      const angle = 4 * Math.atan2(dy, dx);
      target[at] = Math.log(Math.sqrt(dx * dx + dy * dy) + 0.02);
      target[at + 1] = Math.sqrt(Math.abs(Math.cos(angle)));
      target[at + 2] = Math.sqrt(Math.abs(Math.sin(angle)));
    };
    return (time) => {
      const opened = time * 0.1;
      const sizes = Array.from(
        { length: 40 },
        (_, i) => FIRST * Math.exp(GROWTH * (i - 20 + opened)),
      );
      return (x, y) => {
        let from = point;
        let at = 0;
        if (Number.isInteger(x) && Number.isInteger(y) && x < columns && y < known.length) {
          from = table;
          at = (y * columns + x) * 3;
          if (!known[y]) {
            known[y] = 1;
            for (let i = 0; i < columns; i++) write(table, (y * columns + i) * 3, i, y);
          }
        } else write(point, 0, x, y);
        const distance = Math.exp(from[at]);
        if (distance < CORE) return 0.3 + 0.65 * clamp(distance / CORE);
        const inner = Math.floor((from[at] - Math.log(FIRST)) / GROWTH - opened);
        for (let ring = inner; ring < inner + 3; ring++) {
          const petal = from[at + (ring & 1 ? 2 : 1)];
          const edge = sizes[ring + 20] * (0.72 + 0.28 * petal);
          if (distance < edge) {
            const fade = clamp((distance / edge - 0.4) / 0.6);
            return 0.05 + 0.9 * fade * fade * (0.35 + 0.65 * petal);
          }
        }
        return 0.05;
      };
    };
  },
};

const SHELF = 84;
const SHELF_STARTS = [0.1, 0.55, 0.3, 0.8, 0.2, 0.6, 0.35, 0.7, 0.15];
// By shelf: where its ball starts, as a share of the width, and which way it rolls.
const BALLS: Record<number, readonly [start: number, way: 1 | -1]> = {
  0: [0.78, 1],
  1: [0.34, -1],
  2: [0.6, 1],
  3: [0.9, -1],
  5: [0.86, 1],
  7: [0.93, -1],
};

// Long shelves that fade in turns, with a few balls rolling along them.
const shelves: Picture = {
  pace: 0.15,
  still: 0,
  prepare:
    ({ width }) =>
    (time) =>
    (x, y) => {
      const shelf = Math.floor(y / SHELF);
      const kind = shelf % SHELF_STARTS.length;
      const ball = BALLS[kind];
      if (ball) {
        const [start, way] = ball;
        const dx = x - (fraction(start + (way * time) / LOOP + 0.1) * 1.2 - 0.1) * width;
        const dy = y - (shelf + 0.5) * SHELF;
        if (dx * dx + dy * dy < SHELF * SHELF * 0.235)
          return 0.18 + 0.8 * clamp(0.5 + (way * dx) / SHELF);
      }
      const fade = fraction((x / width) * 0.8 + SHELF_STARTS[kind]);
      return 0.1 + 0.62 * (shelf & 1 ? 1 - fade : fade);
    },
};

// Rows of long blocks, each row one step further along.
const steps: Picture = {
  pace: 0.65,
  still: 6,
  prepare: () => (time) => (x, y) => {
    const row = Math.floor(y / UNIT);
    const fade = fraction((x - row * UNIT) / (UNIT * 4) + time / LOOP);
    return 0.05 + 0.9 * fade * fade;
  },
};

const CELL = UNIT * 1.25;

// Rows of balls, each lit from another side.
const discs: Picture = {
  pace: 0.65,
  still: 6,
  prepare: () => (time) => {
    const lights = Array.from({ length: 8 }, (_, i) => {
      const angle = TURN * (i / 8 + time / LOOP);
      return [Math.cos(angle), Math.sin(angle)] as const;
    });
    return (x, y) => {
      const column = Math.floor(x / CELL);
      const row = Math.floor(y / CELL);
      const dx = x - (column + 0.5) * CELL;
      const dy = y - (row + 0.5) * CELL;
      if (dx * dx + dy * dy < CELL * CELL * 0.2) {
        const [lightX, lightY] = lights[(column * 2 + row * 3) & 7];
        return 0.06 + 0.92 * clamp(0.5 + (dx * lightX + dy * lightY) / (CELL * 0.9));
      }
      return 0.06 + 0.16 * fraction(y / (CELL * 4));
    };
  },
};

export const PICTURES = {
  eclipse,
  horizon,
  sheen,
  glow: glowOf(1),
  "small-glow": glowOf(0.45),
  current,
  bloom,
  shelves,
  steps,
  discs,
};
export type PictureName = keyof typeof PICTURES;

/** A moving picture plays once: it slows down for this many seconds, then rests on its still. */
export const SETTLE = 15;

/** The moment to show after `elapsed` seconds of movement. */
export function settle({ pace, still }: Pick<Picture, "pace" | "still">, elapsed: number) {
  const left = Math.max(0, 1 - elapsed / SETTLE);
  return still - ((pace * SETTLE) / 2) * left * left;
}

/** One of the list at random, but never the one shown last. */
export function pickNext<T extends { picture: PictureName }>(
  list: readonly T[],
  last: string | null,
  random = Math.random,
): T {
  const others = list.filter(({ picture }) => picture !== last);
  const from = others.length > 0 ? others : list;
  return from[Math.floor(random() * from.length)];
}

/**
 * Where the words sit. `corner` dims the lower left, for a tall picture. `band` is for a short one:
 * its light fades sideways, and on phones, where the words sit under the light, downward. `spot`
 * dims only around a few words at the lower left of a small picture, and everything below them.
 */
export type Quiet = "corner" | "band" | "spot";
/** The words' box, measured from the picture's top left corner. */
export type Words = { right: number; top: number };

const PHONE = 768;

/** How much of the picture shows at each point: 1 is all of it, 0.14 is behind the words. */
export function quietMask(quiet: Quiet, { width, height }: Box, words: Words): Shade {
  if (quiet === "spot") {
    return (x, y) => {
      const away = Math.hypot(Math.max(0, x - words.right - 12), Math.max(0, words.top - 12 - y));
      return 0.14 + 0.86 * smoothstep(0, 72, away);
    };
  }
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
