import { pageThemes, themeColors, type PageTheme } from "../theme-colors.ts";
import { createRamp, parseHex, toHex, type Rgb } from "./ramp.ts";

/** The colors art can have. `tint` and `tint-2` follow the page theme. */
export type ArtColor =
  | "dusk-lavender"
  | "dusk-indigo"
  | "dusk-rose"
  | "dusk-amber"
  | "art-green"
  | "art-leaf"
  | "art-larimar"
  | "tint"
  | "tint-2";

export type ArtColors = {
  /** The dark end. */
  core: ArtColor;
  /** The light end. The same as `core` if left out. */
  accent?: ArtColor;
};

type Ramp = {
  at: (shade: number) => Rgb;
  /** Its darkest color, for a box whose picture isn't drawn yet. */
  dark: string;
};

const ramps = new Map<string, Ramp>();
const hexOf = (color: ArtColor, theme: PageTheme) =>
  color === "tint" || color === "tint-2" ? pageThemes[theme][color] : themeColors[color];

/** The ramp for these colors in this theme. Always the same object for the same colors. */
export function rampFor({ core, accent = core }: ArtColors, theme: PageTheme): Ramp {
  const colors = [hexOf(core, theme), hexOf(accent, theme)];
  const key = colors.join();
  let ramp = ramps.get(key);
  if (!ramp) {
    const at = createRamp(parseHex(colors[0]), parseHex(colors[1]));
    ramp = { at, dark: toHex(at(0.05)) };
    ramps.set(key, ramp);
  }
  return ramp;
}
