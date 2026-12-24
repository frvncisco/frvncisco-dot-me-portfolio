// Turns two colors into a ramp of 256, from the darkest shade of the first to the lightest of the
// second. Hue and strength come from the colors, but lightness is fixed, so text keeps its contrast
// whatever the colors are. The math is OKLCH.

export type Rgb = readonly [red: number, green: number, blue: number];

// [position in the ramp, OKLCH lightness]
const LIGHTNESS = [
  [0, 0.25],
  [0.4, 0.43],
  [0.75, 0.69],
  [1, 0.88],
] as const;
const TURN = Math.PI * 2;

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const smoothstep = (from: number, to: number, value: number) => {
  const x = clamp((value - from) / (to - from));
  return x * x * (3 - 2 * x);
};

const toLinear = (channel: number) => {
  const v = channel / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

export function parseHex(hex: string): Rgb {
  const channel = (at: number) => parseInt(hex.slice(at, at + 2), 16);
  return [channel(1), channel(3), channel(5)];
}

export const toHex = (color: Rgb) =>
  `#${color.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;

function toChromaAndHue(color: Rgb) {
  const [r, g, b] = color.map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bee = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { chroma: Math.hypot(a, bee), hue: Math.atan2(bee, a) };
}

function toLinearRgb(lightness: number, chroma: number, hue: number) {
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

// The color at this lightness and hue, with as much of the chroma as the screen can show.
function fitted(lightness: number, chroma: number, hue: number): Rgb {
  const fits = (c: number) =>
    toLinearRgb(lightness, c, hue).every((v) => v > -0.0005 && v < 1.0005);
  let shown = chroma;
  if (!fits(chroma)) {
    let low = 0;
    let high = chroma;
    for (let i = 0; i < 14; i++) {
      const middle = (low + high) / 2;
      if (fits(middle)) low = middle;
      else high = middle;
    }
    shown = low;
  }
  const [r, g, b] = toLinearRgb(lightness, shown, hue).map((v) =>
    Math.round(255 * clamp(toGamma(clamp(v)))),
  );
  return [r, g, b];
}

/** The color for a shade from 0 (dark, all core) to 1 (light, all accent). */
export function createRamp(core: Rgb, accent: Rgb): (shade: number) => Rgb {
  const from = toChromaAndHue(core);
  const to = toChromaAndHue(accent);
  let turn = to.hue - from.hue;
  turn -= Math.round(turn / TURN) * TURN; // the short way round
  return (shade) => {
    let i = 0;
    while (i < LIGHTNESS.length - 2 && shade > LIGHTNESS[i + 1][0]) i++;
    const [start, dark] = LIGHTNESS[i];
    const [end, light] = LIGHTNESS[i + 1];
    const lightness = dark + (light - dark) * clamp((shade - start) / (end - start));
    const mix = smoothstep(0.15, 0.85, shade);
    return fitted(lightness, from.chroma + (to.chroma - from.chroma) * mix, from.hue + turn * mix);
  };
}
