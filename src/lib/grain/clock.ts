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

// Where each picture that plays on hover stopped. A new theme mounts the picture again in other
// colors, and it goes on from there instead of jumping back.
const stopped = new WeakMap<HTMLElement, { picture: string; time: number }>();

export const rememberTime = (host: HTMLElement, picture: string, time: number) => {
  stopped.set(host, { picture, time });
};
export const recallTime = (host: HTMLElement, picture: string) => {
  const last = stopped.get(host);
  return last?.picture === picture ? last.time : undefined;
};

// Areas that had the pointer when their picture was taken down, for the one that takes its place.
const underPointer = new WeakSet<HTMLElement>();

/**
 * Tells when the pointer or the keyboard focus is on what the art belongs to: the link, button or
 * tile (`data-tile`) around it. It can already be there at the start. Returns the cleanup.
 */
export function watchHover(element: HTMLElement, onChange: (over: boolean) => void): () => void {
  const area = element.closest<HTMLElement>("a, button, [data-tile]") ?? element;
  let isUnder = underPointer.delete(area);
  let wasOver = false;

  const update = () => {
    const isFocused =
      area.matches(":focus-visible") || area.querySelector(":focus-visible") !== null;
    const isOver = isUnder || isFocused;
    if (isOver !== wasOver) onChange(isOver);
    wasOver = isOver;
  };
  const isInside = ({ clientX, clientY }: PointerEvent) => {
    const box = area.getBoundingClientRect();
    return clientX >= box.left && clientX < box.right && clientY >= box.top && clientY < box.bottom;
  };
  // The fade to another theme covers the page, and the browser then says that the mouse has left,
  // with no word when it is back. So a mouse that is still inside counts until it moves out.
  const follow = (event: PointerEvent) => {
    if (isInside(event)) return;
    isUnder = false;
    document.removeEventListener("pointermove", follow);
    update();
  };
  const enter = () => {
    isUnder = true;
    document.removeEventListener("pointermove", follow);
    update();
  };
  const leave = (event: PointerEvent) => {
    isUnder = event.pointerType === "mouse" && isInside(event);
    if (isUnder) document.addEventListener("pointermove", follow);
    update();
  };

  area.addEventListener("pointerenter", enter);
  area.addEventListener("pointerleave", leave);
  area.addEventListener("focusin", update);
  area.addEventListener("focusout", update);
  if (isUnder) document.addEventListener("pointermove", follow);
  update();
  return () => {
    if (isUnder) underPointer.add(area);
    area.removeEventListener("pointerenter", enter);
    area.removeEventListener("pointerleave", leave);
    area.removeEventListener("focusin", update);
    area.removeEventListener("focusout", update);
    document.removeEventListener("pointermove", follow);
  };
}
