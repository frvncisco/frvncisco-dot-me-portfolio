// The soft light behind a page header. The parent needs `relative isolate overflow-hidden`.
export function Glow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-1 bg-[radial-gradient(circle_var(--glow-radius)_at_var(--glow-x)_50%,var(--glow),transparent)] opacity-50 [--glow-radius:170px] [--glow-x:calc(100%-34px)] min-[1101px]:opacity-100 md:[--glow-radius:360px] md:[--glow-x:calc(100%-180px)]"
    />
  );
}
