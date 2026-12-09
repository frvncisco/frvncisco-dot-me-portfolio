"use client";

import { Dither, type DitherProps } from "@/components/magicui/dither";
import { useEffect, useState } from "react";

export type Ripple = {
  spacing: number; // px from one ring to the next
  flow: number; // how fast rings travel; negative pulls them inward
  reach: number; // px a ripple travels before it fades out
  sharpness: number; // higher: thinner rings, more empty space
  brightness: number;
  haze: number; // faint dots between the rings
  sources: number; // 1 to 4, taken from `points` in order
  points: [number, number][]; // 0 to 1 from the bottom left
  offbeat: number; // speed of the 2nd and 4th source relative to the others
  drift: number; // px the sources wander
  driftPace: number;
  cursor: number; // strength of the ripple under the pointer
  cursorFlow: number;
  roundness: number; // 1 diamond, 2 circle, 8 nearly square
  stretch: number; // above 1: wider than tall
  wobble: number; // px of hand-drawn unevenness
  arms: number; // whole numbers; above 0 turns rings into a spiral
};

// Edit these, or try values at /dither-lab (dev only) and paste what it copies.
export const RIPPLE: Ripple = {
  spacing: 200,
  flow: 0.5,
  reach: 720,
  sharpness: 1.5,
  brightness: 0.5,
  haze: 0.05,
  sources: 2,
  points: [
    [0.82, 0.82],
    [0.18, 0.12],
    [0.2, 0.85],
    [0.8, 0.15],
  ],
  offbeat: 0.5,
  drift: 140,
  driftPace: 1,
  cursor: 1.3,
  cursorFlow: 2,
  roundness: 2.5,
  stretch: 1,
  wobble: 10,
  arms: 1,
};

// Anything not set here is Dither's own default.
export const DOTS = {
  dotSize: 3,
  matrix: 8,
  intensity: 1.5,
  speed: 0.2,
  interactive: true,
} satisfies DitherProps;

// Faintest to strongest. globals.css orders them per theme.
export const COLORS = [
  "transparent",
  "var(--ripple-1)",
  "var(--ripple-2)",
  "var(--ripple-3)",
  "var(--ripple-4)",
];

// GLSL won't multiply a float by an int, so every number needs its decimal point.
const float = (value: number) => value.toFixed(4);

export function rippleShader(r: Ripple) {
  const distance =
    r.roundness === 2
      ? "length(v)"
      : `pow(pow(abs(v.x) + 0.001, ${float(r.roundness)}) + pow(abs(v.y) + 0.001, ${float(r.roundness)}), ${float(1 / r.roundness)})`;
  const sources = r.points.slice(0, r.sources).map(([x, y], i) => {
    const [side, pace] = i % 2 === 0 ? ["+", 1] : ["-", r.offbeat];
    return `s += ring(p, uSize * vec2(${float(x)}, ${float(y)}) ${side} drift, t * ${float(pace)});`;
  });

  return `
float ring(vec2 p, vec2 c, float t) {
  vec2 v = (p - c) / vec2(${float(r.stretch)}, 1.0);
  float d = ${distance} + ${float(r.wobble)} * (noise(p / 70.0 + t * 0.2) - 0.5) * 2.0;
  float turn = ${float(r.arms)} * atan(v.y, v.x + 0.001);
  return sin(d * ${float((2 * Math.PI) / r.spacing)} - t * ${float(r.flow)} + turn)
    * exp(-max(d, 0.0) / ${float(r.reach)});
}
float field(vec2 uv, float t) {
  vec2 p = uv * uSize;
  vec2 drift = vec2(sin(t * ${float(0.21 * r.driftPace)}), cos(t * ${float(0.17 * r.driftPace)})) * ${float(r.drift)};
  float s = 0.0;
  ${sources.join("\n  ")}
  s += uPointerOn * ${float(r.cursor)} * ring(p, uPointer * uSize, t * ${float(r.cursorFlow)});
  return clamp(pow(max(s, 0.0), ${float(r.sharpness)}) * ${float(r.brightness)} + ${float(r.haze)}, 0.0, 1.0);
}`;
}

const SHADER = rippleShader(RIPPLE);

// WCAG 2.2.2: motion that starts by itself must stop within 5s or have a pause control.
const SETTLE_AFTER_MS = 5000;

// Fills its parent, behind the content. The parent needs `relative isolate`.
export function HeroDither() {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), SETTLE_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dither
      {...DOTS}
      shader={SHADER}
      colors={COLORS}
      speed={settled ? 0 : DOTS.speed}
      className="-z-10"
    />
  );
}
