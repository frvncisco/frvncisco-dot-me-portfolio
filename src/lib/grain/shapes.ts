import { LOOP, type Shade } from "./art.ts";
import { clamp } from "./ramp.ts";

// Nightframe's cut-out shapes: the ones the site uses from the general set, then the pictures of
// particular things on About. Each gives a shade for a point from -1 to 1, once `cut` has said how
// much of the point the shape covers. They repeat exactly after LOOP seconds.

const TURN = Math.PI * 2;
const fraction = (value: number) => value - Math.floor(value);

// These two pass between a shape and the painter on every point. Returning pairs would make
// millions of short-lived objects.
let pointSize = 0.01;
let covered = 1;

/** The width of a canvas pixel, over which an outline fades. */
export const setPointSize = (size: number) => {
  pointSize = size;
};
/** How much of the last point the shape covers, from 0 to 1. */
export const coverage = () => covered;

// Takes the distance to the outline, negative inside. False when the point is outside.
function cut(distance: number) {
  covered = clamp(0.5 - distance / pointSize);
  return covered > 0;
}

type Moment = (time: number) => Shade;

const ball: Moment = (time) => {
  const angle = (TURN * time) / LOOP - 2.3;
  const lightX = Math.cos(angle);
  const lightY = Math.sin(angle);
  return (x, y) => {
    if (!cut(Math.sqrt(x * x + y * y) - 0.94)) return 0;
    const light = clamp(0.5 + (x * lightX + y * lightY) / 1.9);
    return 0.08 + 0.9 * light * light;
  };
};

const wheel: Moment = (time) => {
  const angle = (TURN * time) / LOOP + 0.7;
  return (x, y) => {
    const distance = Math.sqrt(x * x + y * y);
    if (!cut(Math.max(distance - 0.94, 0.16 - distance))) return 0;
    const fade = fraction(Math.min(2.999, (distance - 0.16) / 0.26));
    const sheen = Math.cos(Math.atan2(y, x) + angle);
    return 0.08 + 0.9 * fade * fade * (0.3 + 0.7 * sheen * sheen);
  };
};

const flower: Moment = (time) => (x, y) => {
  const distance = Math.sqrt(x * x + y * y);
  const petal = Math.abs(Math.cos(3 * (Math.atan2(y, x) + (TURN * time) / (LOOP * 6))));
  const edge = 0.94 * (0.4 + 0.6 * Math.sqrt(petal));
  if (!cut((distance - edge) * 0.6)) return 0;
  if (distance < 0.25) return 0.14 + 0.84 * clamp(0.5 - y / 0.5);
  if (distance < 0.31) return 0.06;
  const fade = distance / edge;
  return 0.08 + 0.9 * fade * fade * (0.3 + 0.7 * petal);
};

const pinwheel: Moment = (time) => (x, y) => {
  const distance = Math.sqrt(x * x + y * y);
  if (!cut(distance - 0.94)) return 0;
  const fade = fraction(
    (7 * Math.atan2(y, x)) / TURN + 1.5 * Math.log(distance + 0.25) - (2 * time) / LOOP,
  );
  return 0.08 + 0.9 * fade * fade;
};

// A rounded bar: brightest a little off its middle, with a thin light along one edge.
function metal(across: number, middle: number) {
  const main = (across - middle) / 0.34;
  const rim = (across - 0.92) / 0.2;
  return 0.05 + 0.9 * Math.exp(-main * main) + 0.28 * Math.exp(-rim * rim);
}

const pipe: Moment = (time) => (x, y) => {
  const a = x + 0.16;
  const b = y - 0.16;
  let across: number;
  let along: number;
  if (a < 0) {
    across = -b - 0.7;
    along = a;
  } else if (b > 0) {
    across = a - 0.7;
    along = 0.7 * (Math.PI / 2) + b;
  } else {
    across = Math.sqrt(a * a + b * b) - 0.7;
    along = 0.7 * Math.atan2(a, -b);
  }
  if (a < 0 && b > 0) across = 9;
  if (!cut(Math.max(Math.abs(across) - 0.36, -0.92 - x, y - 0.92))) return 0;
  const sheen = 0.6 + 0.4 * Math.cos(TURN * (along * 0.45 - time / LOOP));
  return metal(-across / 0.36, -0.3) * sheen + 0.03;
};

const coil: Moment = (time) => (x, y) => {
  const slanted = y + x * 0.24;
  const bar = Math.max(-2, Math.min(2, Math.round(slanted / 0.31)));
  const across = slanted - bar * 0.31;
  const past = Math.max(0, Math.abs(x) - 0.72);
  if (!cut(Math.sqrt(past * past + across * across) - 0.15)) return 0;
  const sheen = 0.5 + 0.5 * Math.cos(x * 1.25 + 0.5 - (TURN * time) / LOOP - bar * 0.3);
  return metal(across / 0.15, -0.25) * (0.5 + 0.5 * sheen) + 0.05;
};

/** A building of blocks, each lower and wider than the last: [half its width, its top]. */
function building(
  blocks: readonly (readonly [half: number, top: number])[],
  shade: (inBlock: number, below: number, block: number, isLeft: boolean) => number,
  bottom = 2,
): Shade {
  return (x, y) => {
    const side = Math.abs(x);
    let distance = Infinity;
    for (const [half, top] of blocks) distance = Math.min(distance, Math.max(side - half, top - y));
    if (!cut(Math.max(distance, y - bottom))) return 0;
    let block = 0;
    while (block < blocks.length - 1 && side > blocks[block][0]) block++;
    const inner = block > 0 ? blocks[block - 1][0] : 0;
    const across = block > 0 ? clamp((side - inner) / (blocks[block][0] - inner)) : 1;
    return shade(across, y - blocks[block][1], block, x < 0);
  };
}

const tower: Moment = (time) =>
  building(
    [
      [0.17, -0.94],
      [0.4, -0.56],
      [0.63, -0.12],
      [0.86, 0.34],
    ],
    (_, below, block, isLeft) => {
      const fade = clamp(1 - below / (1.15 - block * 0.12));
      const glow = 0.5 + 0.5 * Math.cos(TURN * (time / LOOP - block * 0.14));
      return 0.08 + 0.9 * fade ** 1.7 * (isLeft ? 1 : 0.62) * (0.68 + 0.32 * glow);
    },
    0.92,
  );

// Two towers of Atlanta, with light along the outer edge of every block.
const lit =
  (time: number, height: number, delay: number) =>
  (across: number, below: number, block: number, isLeft: boolean) => {
    const fade = clamp(1 - below / height);
    const glow = 0.5 + 0.5 * Math.cos(TURN * (time / LOOP - block * delay));
    const light = across ** 1.25 * Math.sqrt(fade) * fade;
    return 0.05 + 0.93 * light * (isLeft ? 1 : 0.66) * (0.82 + 0.18 * glow);
  };

const plaza: Moment = (time) =>
  building(
    [
      [0.03, -0.98],
      [0.11, -0.66],
      [0.2, -0.48],
      [0.29, -0.3],
      [0.38, -0.12],
    ],
    lit(time, 2.1, 0.14),
  );

const spire: Moment = (time) =>
  building(
    [
      [0.05, -0.7],
      [0.2, -0.42],
      [0.36, -0.2],
    ],
    lit(time, 2, 0.2),
  );

const drumtop: Moment = (time) => (x, y) => {
  const half = 0.34;
  const wall = Math.max(Math.abs(x) - half, -0.46 - y);
  if (!cut(Math.min(wall, Math.hypot(x, (y + 0.46) * 1.9) - half))) return 0;
  const flute = ((x + half) / (2 * half)) * 5;
  const index = Math.floor(flute);
  const fade = clamp(1 - (y + 0.64) / 1.9);
  const glow = 0.5 + 0.5 * Math.cos(TURN * (time / LOOP - index * 0.12));
  const light = (1 - (flute - index)) ** 1.3 * Math.sqrt(fade) * fade;
  return 0.05 + 0.9 * light * (1.05 - 0.1 * index) * (0.82 + 0.18 * glow);
};

/** The distance to a box with rounded corners. */
function roundedBox(x: number, y: number, halfWidth: number, halfHeight: number, radius: number) {
  const a = Math.abs(x) - halfWidth + radius;
  const b = Math.abs(y) - halfHeight + radius;
  return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - radius;
}

function thumbstick(x: number, y: number) {
  const distance = Math.sqrt(x * x + y * y);
  if (distance > 0.12) return 0;
  if (distance > 0.096) return 0.03;
  return 0.08 + 0.7 * clamp(0.55 - (x + y) / 0.312) ** 1.6;
}

// A handheld console: screen, two sticks, a cross and four buttons.
const deck: Moment = (time) => {
  const glow = 0.5 + 0.5 * Math.cos((TURN * time) / LOOP);
  return (x, y) => {
    if (!cut(roundedBox(x, y, 0.96, 0.44, 0.24))) return 0;
    if (roundedBox(x, y, 0.55, 0.34, 0.05) < 0) {
      if (roundedBox(x, y, 0.51, 0.3, 0.03) > 0) return 0.04;
      const light = 1 - Math.hypot(x * 1.1, y - 0.34) / (0.62 + 0.12 * glow);
      return 0.06 + 0.86 * clamp(light) ** 1.2;
    }
    const stick = thumbstick(x + 0.755, y - 0.14) || thumbstick(x - 0.755, y - 0.14);
    if (stick) return stick;
    const side = Math.abs(Math.abs(x) - 0.755);
    const up = Math.abs(y + 0.18);
    const isControl =
      x > 0
        ? Math.min(Math.hypot(side - 0.075, up), Math.hypot(side, up - 0.075)) < 0.034
        : Math.min(Math.max(side - 0.105, up - 0.036), Math.max(up - 0.105, side - 0.036)) < 0;
    if (isControl) return 0.05;
    return 0.3 + 0.6 * clamp(0.55 - x * 0.32 - y * 0.55) ** 1.4;
  };
};

// Which of a grid of nine places has a pip, by number.
const PIPS: Record<number, readonly number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

const domino =
  (upper: number, lower: number): Moment =>
  (time) => {
    const glow = 0.06 * Math.cos((TURN * time) / LOOP);
    return (x, y) => {
      if (!cut(roundedBox(x, y, 0.47, 0.93, 0.13))) return 0;
      const isUpper = y < 0;
      const fromMiddle = isUpper ? y + 0.465 : y - 0.465;
      for (const place of PIPS[isUpper ? upper : lower]) {
        const dx = x - ((place % 3) - 1) * 0.265;
        const dy = fromMiddle - (Math.floor(place / 3) - 1) * 0.265;
        if (dx * dx + dy * dy < 0.0088) return 0.04 + 0.22 * clamp(dy / 0.19 + 0.3);
      }
      if (Math.abs(y) < 0.018) return 0.12;
      return 0.27 + 0.69 * clamp(0.5 - fromMiddle / 0.93 + x * 0.22 + glow) ** 1.5;
    };
  };

// A blue stone found only in the Dominican Republic, with pale veins.
const larimar: Moment = (time) => {
  const drift = (TURN * time) / LOOP;
  return (x, y) => {
    const angle = Math.atan2(y * 1.2, x);
    const distance = Math.sqrt(x * x + y * y * 1.44);
    const edge = 0.88 + 0.045 * Math.cos(2 * angle + 0.6) + 0.025 * Math.cos(3 * angle - 1);
    if (!cut(distance - edge)) return 0;
    const u =
      x * 3.4 +
      0.9 * Math.sin(y * 4.2 + 1 + 0.25 * Math.sin(drift)) +
      0.5 * Math.sin(x * 5 + y * 3);
    const v = y * 3.6 + 0.8 * Math.sin(x * 3.8 + 0.25 * Math.cos(drift));
    const vein = 1 - clamp(Math.min(Math.abs(Math.sin(u)), Math.abs(Math.sin(v))) / 0.62);
    const light = 0.36 * clamp(0.5 - (x + y) * 0.45);
    return clamp(0.2 + light + 0.5 * vein * vein * (distance < edge * 0.97 ? 1 : 0.6));
  };
};

// A curved band around a point above it, with three faces and a stem.
const plantain: Moment = (time) => {
  const glow = 0.08 * Math.cos((TURN * time) / LOOP);
  return (x, y) => {
    const down = y + 0.98;
    const distance = Math.sqrt(x * x + down * down);
    const angle = Math.atan2(x, down);
    const along = angle / 0.9;
    const half = 0.3 * Math.sqrt(Math.max(0, 1 - along * along)) * (1 - 0.12 * along);
    const stem = Math.max(
      Math.abs(distance - 1.12 - (angle - 0.8) * 0.1) - 0.055,
      Math.abs(angle - 0.92) - 0.13,
    );
    const body = Math.abs(along) < 1 ? Math.abs(distance - 1.12) - half : 9;
    if (!cut(Math.min(body, stem))) return 0;
    if (body > 0 || angle > 0.86) return 0.1;
    const across = (distance - 1.12) / half;
    let fade = (across - 0.42) / 0.58;
    if (across < -0.3) fade = (across + 1) / 0.7;
    else if (across < 0.42) fade = (across + 0.3) / 0.72;
    const light = 0.72 + 0.28 * clamp(0.5 - along * 0.6 + glow);
    return 0.16 + 0.76 * clamp(fade) ** 1.4 * light;
  };
};

const LEAVES = [-2.95, -2.45, -1.95, -1.5, -1.1, -0.65, -0.18]; // their angles
const LEAF = 0.8;

const palm: Moment = (time) => {
  const sway = 0.05 * Math.sin((TURN * time) / LOOP);
  const leaves = LEAVES.map((angle) => [Math.cos(angle + sway), Math.sin(angle + sway)] as const);
  return (x, y) => {
    const down = y + 0.2; // from the top of the trunk
    const trunk = Math.max(
      Math.abs(x - 0.1 * Math.sin(down * 1.5)) - (0.045 + 0.035 * clamp(down / 1.2)),
      -down,
    );
    let light = 0;
    let distance = 9;
    for (const [cos, sin] of leaves) {
      const along = x * cos + down * sin;
      const part = along / LEAF;
      if (part <= 0 || part >= 1) continue;
      const across =
        (down * cos - x * sin) * (cos < 0 ? -1 : 1) - 0.42 * along * along * (0.35 + Math.abs(cos));
      const edge = Math.abs(across) - 0.15 * Math.sin(Math.PI * part ** 0.7);
      distance = Math.min(distance, edge);
      if (edge < 0 && !light) light = 0.12 + 0.82 * part ** 1.1 * (across < 0 ? 1 : 0.4);
    }
    if (!cut(Math.min(distance, trunk))) return 0;
    if (light) return light;
    const ring = fraction(down * 4.2);
    return 0.1 + 0.5 * ring * ring;
  };
};

// The drum of merengue: a skin on top, two hoops and a zigzag of rope.
const tambora: Moment = (time) => {
  const glow = 0.06 * Math.cos((TURN * time) / LOOP);
  return (x, y) => {
    const skin = (x * x) / 0.6 + (y + 0.52) ** 2 / 0.05 - 1;
    const base = (x * x) / 0.6 + (y - 0.56) ** 2 / 0.05 - 1;
    const wall = Math.max(
      Math.abs(x) - (0.775 + 0.09 * Math.cos(y * 1.5)),
      Math.abs(y - 0.02) - 0.54,
    );
    if (!cut(Math.min(wall, skin * 0.12, base * 0.12))) return 0;
    if (skin < 0) {
      const inner = (x * x) / 0.47 + (y + 0.52) ** 2 / 0.034 - 1;
      return inner < 0 ? 0.55 + 0.42 * clamp(0.6 - x * 0.6 + glow) : 0.06;
    }
    const down = y - 0.2 * Math.sqrt(Math.max(0, 1 - (x * x) / 0.62)); // hoops curve with the drum
    if (Math.abs(down + 0.34) < 0.035 || Math.abs(down - 0.48) < 0.035) return 0.88;
    if (down <= -0.34 || down >= 0.48) return 0.12;
    const around = (Math.asin(Math.max(-1, Math.min(1, x / 0.82))) / (Math.PI / 2)) * 3.5;
    const zigzag = Math.abs(fraction(around) * 2 - 1);
    const part = (down + 0.34) / 0.82;
    if (Math.abs(zigzag - part) < 0.085) return 0.06;
    return zigzag > part
      ? 0.18 + 0.6 * clamp(part * 0.9) * clamp(0.8 - x * 0.5)
      : 0.18 + 0.5 * clamp(1 - part) * clamp(0.7 - x * 0.5);
  };
};

export const SHAPES = {
  ball,
  wheel,
  flower,
  pinwheel,
  coil,
  pipe,
  tower,
  plaza,
  spire,
  drumtop,
  deck,
  "domino-5-3": domino(5, 3),
  "domino-6-2": domino(6, 2),
  "domino-1-5": domino(1, 5),
  "domino-4-4": domino(4, 4),
  larimar,
  plantain,
  palm,
  tambora,
};
export type ShapeName = keyof typeof SHAPES;
