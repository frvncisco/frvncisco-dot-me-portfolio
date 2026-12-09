// Dims the dither behind the words only; without it they fail contrast. Goes first inside a
// `relative` wrapper around the text, and assumes the hero's side and bottom padding.
export function HeroShade() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-5 -top-28 -bottom-10 -z-5 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--background)_62%,transparent)_calc(100%-7rem),transparent)] md:-inset-x-8"
    />
  );
}
