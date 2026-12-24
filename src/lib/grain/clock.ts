// One clock for the page. A picture draws a few rows per screen refresh, so it never holds up the
// page.
export type Painter = {
  /** Draws until the deadline. Returns whether there is more to do. */
  step: (now: number, deadline: number) => boolean;
};

const BUDGET_MS = 8; // drawing time per screen refresh, shared by every picture on the page

const live = new Set<Painter>();
let request = 0;
let turn = 0;

function wake() {
  if (!request && live.size > 0) request = requestAnimationFrame(tick);
}

function tick(now: number) {
  request = 0;
  const deadline = performance.now() + BUDGET_MS;
  const painters = [...live];
  turn++;
  for (let i = 0; i < painters.length && performance.now() < deadline; i++) {
    const painter = painters[(i + turn) % painters.length];
    if (!painter.step(now, deadline)) live.delete(painter);
  }
  wake();
}

/** Asks for a turn at the next refresh, and at each one after it until `step` returns false. */
export function run(painter: Painter) {
  live.add(painter);
  wake();
}

export function stop(painter: Painter) {
  live.delete(painter);
}

/**
 * Tells when the pointer or the keyboard focus is on what the art belongs to: the link, button or
 * tile (`data-tile`) around it. Returns the cleanup.
 */
export function watchHover(element: HTMLElement, onChange: (over: boolean) => void): () => void {
  const area = element.closest<HTMLElement>("a, button, [data-tile]") ?? element;
  const enter = () => onChange(true);
  const leave = () => onChange(false);
  area.addEventListener("pointerenter", enter);
  area.addEventListener("pointerleave", leave);
  area.addEventListener("focusin", enter);
  area.addEventListener("focusout", leave);
  return () => {
    area.removeEventListener("pointerenter", enter);
    area.removeEventListener("pointerleave", leave);
    area.removeEventListener("focusin", enter);
    area.removeEventListener("focusout", leave);
  };
}
