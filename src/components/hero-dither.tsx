"use client";

import { Dither, type DitherProps } from "@/components/magicui/dither";

// Edit these. Anything not set here is Dither's own default.
const SETTINGS = {
  pattern: "glow",
  colors: ["transparent", "var(--dither)"],
} satisfies DitherProps;
// The box the field fills (the glow centers itself in it) and how its edges fade.
const PLACEMENT = "bottom-auto left-auto h-3/4 w-4/5 mask-b-from-50% mask-l-from-50% md:w-1/2";

export function HeroDither() {
  return (
    // Takes only the free space above the headline, so dots never sit behind the text. The negative
    // margins undo the page padding, so the field is clipped at the shell's edge, not short of it.
    <div className="relative -mx-5 flex-1 md:-mx-8">
      <Dither {...SETTINGS} className={PLACEMENT} />
    </div>
  );
}
