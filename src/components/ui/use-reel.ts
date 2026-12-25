import { useEffect, useRef, useState } from "react";

const ROWS = 4;
const PEEK = 48; // How much of the next row shows, gap included.
const FADE = 64;
const FADE_TOP = 12;
const SPEED = 20; // px per second
const DRAG_FROM = 4; // px the mouse moves before a press is a drag, so that links can be clicked.
const HOLD = 800; // How long the list waits after someone scrolls it, in ms.

// Moves a list that is taller than its panel: it drifts upward without end, stops under the pointer,
// where it can be scrolled or dragged, and waits while someone scrolls it or focuses it with the
// keyboard. A finger can't rest on it like a pointer, so a touch stops it until the tab changes.
// The loop needs a second copy of the list right after the first, shown when `loops` is true. With
// reduced motion there is no drift and no copy, only a list to scroll.
//
// Scrolling by hand doesn't loop, so past either end the page scrolls on as usual.
//
// Sets --rows (the height of four rows and a bit of the fifth) and --fade-top and --fade on the panel.
export function useReel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [loops, setLoops] = useState(false);

  useEffect(() => {
    const panel = panelRef.current;
    const list = listRef.current;
    if (!panel || !list) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let moves = false;
    let onScreen = false;
    let hovered = false;
    let focused = false;
    let touched = false;
    let heldUntil = 0;
    let press: { y: number; top: number } | null = null;
    let dragging = false;
    let top = 0; // Kept here because some browsers round scrollTop.
    let frame = 0;
    let last = 0;

    const isActive = () => panel.dataset.state === "active";
    const setVar = (name: string, value: number) => panel.style.setProperty(name, `${value}px`);

    // From the top of the list to the top of its copy.
    const span = () => {
      const copy = list.nextElementSibling;
      return copy instanceof HTMLElement ? copy.offsetTop - list.offsetTop : 0;
    };

    const moveTo = (value: number) => {
      const length = span();
      if (!length) return;
      top = ((value % length) + length) % length;
      panel.scrollTop = top;
    };

    const fade = () => {
      // Not scrollHeight: it counts the rows while they are still sliding in.
      const left = list.offsetHeight - panel.clientHeight - panel.scrollTop;
      setVar("--fade", moves ? FADE : Math.min(Math.max(left, 0), FADE));
      setVar("--fade-top", moves ? FADE_TOP : Math.min(Math.max(panel.scrollTop, 0), FADE_TOP));
    };

    const step = (now: number) => {
      frame = 0;
      if (!moves || !onScreen || hovered || focused || touched || dragging) return;
      const seconds = last ? Math.min(now - last, 100) / 1000 : 0;
      last = now;
      if (now >= heldUntil) moveTo(top + seconds * SPEED);
      frame = requestAnimationFrame(step);
    };
    const start = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(step);
    };

    const measure = () => {
      if (!isActive()) return;
      const fourth = list.children[ROWS - 1];
      if (fourth instanceof HTMLElement && list.children.length > ROWS) {
        // Offsets, because a row's box moves while it slides in.
        setVar("--rows", fourth.offsetTop + fourth.offsetHeight - list.offsetTop + PEEK);
      }
      moves = !reduced.matches && list.offsetHeight > panel.clientHeight + 1;
      setLoops(moves);
      fade();
      start();
    };

    const onScroll = () => {
      // Anything but our own movement holds the drift, momentum included.
      if (!dragging && Math.abs(panel.scrollTop - top) >= 1) {
        top = panel.scrollTop;
        heldUntil = performance.now() + HOLD;
      }
      if (!moves) fade();
    };
    const onEnter = (event: PointerEvent) => {
      hovered = event.pointerType === "mouse";
    };
    const onLeave = () => {
      hovered = false;
      start();
    };
    // The panel or a link in it.
    const onFocus = ({ target }: FocusEvent) => {
      focused = target instanceof Element && target.matches(":focus-visible");
    };
    const onBlur = () => {
      focused = false;
      start();
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") touched = true;
      else if (moves && event.button === 0) {
        press = { y: event.clientY, top: panel.scrollTop };
      }
    };
    const onMove = (event: PointerEvent) => {
      if (!press) return;
      // Let go outside the panel before the drag began.
      if (!event.buttons) return onUp();
      const moved = press.y - event.clientY;
      if (!dragging && Math.abs(moved) >= DRAG_FROM) {
        dragging = true;
        press = { y: event.clientY, top: panel.scrollTop };
        // From here the press belongs to the panel, so letting go over a link doesn't open it.
        panel.setPointerCapture(event.pointerId);
        panel.dataset.dragging = "";
      } else if (dragging) moveTo(press.top + moved);
    };
    const onUp = () => {
      press = null;
      if (!dragging) return;
      dragging = false;
      delete panel.dataset.dragging;
      start();
    };

    // Each tab starts from its first row.
    const tab = new MutationObserver(() => {
      touched = false;
      top = 0;
      panel.scrollTop = 0;
      measure();
    });
    tab.observe(panel, { attributeFilter: ["data-state"] });
    const size = new ResizeObserver(measure);
    size.observe(panel);
    size.observe(list);
    const view = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
    });
    view.observe(panel);

    const listeners = new AbortController();
    const { signal } = listeners;
    reduced.addEventListener("change", measure, { signal });
    panel.addEventListener("scroll", onScroll, { passive: true, signal });
    panel.addEventListener("pointerenter", onEnter, { signal });
    panel.addEventListener("pointerleave", onLeave, { signal });
    panel.addEventListener("focusin", onFocus, { signal });
    panel.addEventListener("focusout", onBlur, { signal });
    panel.addEventListener("pointerdown", onDown, { signal });
    panel.addEventListener("pointermove", onMove, { signal });
    panel.addEventListener("pointerup", onUp, { signal });
    panel.addEventListener("pointercancel", onUp, { signal });

    return () => {
      cancelAnimationFrame(frame);
      tab.disconnect();
      size.disconnect();
      view.disconnect();
      listeners.abort();
    };
  }, []);

  return { panelRef, listRef, loops };
}
