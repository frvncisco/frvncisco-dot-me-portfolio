import { LOOP } from "./art.ts";
import { recallTime, rememberTime, run, stop, watchHover, type Painter } from "./clock.ts";
import type { Rgb } from "./ramp.ts";
import { coverage, setPointSize, SHAPES, type ShapeName } from "./shapes.ts";
import { getTile, TILE } from "./speckle.ts";

export type ShapeOptions = {
  shape: ShapeName;
  motion: "still" | "hover";
  ramp: (shade: number) => Rgb;
};

const WRAP = TILE - 1;
const FRAME_MS = 33;
const STILL = 6; // the second in the loop that makes the best still
const GRAIN = 0.35;
const SPECK = 0.75; // CSS pixels
// Four points in a pixel, two while it moves, so inner edges are as smooth as the outline.
const POINTS = [
  [0.15, 0.45],
  [-0.15, -0.45],
  [-0.45, 0.15],
  [0.45, -0.15],
] as const;

// Finished stills, so that the same one in another place shows at once instead of being drawn again.
const stills = new WeakMap<ShapeOptions["ramp"], Map<string, ImageData>>();
const MOST_STILLS = 32; // for each pair of colors

function stillsFor(ramp: ShapeOptions["ramp"]) {
  let known = stills.get(ramp);
  if (!known) stills.set(ramp, (known = new Map()));
  return known;
}

/** Draws a cut-out shape on a transparent canvas inside `host`, a square. Returns the cleanup. */
export function mountShape(host: HTMLElement, { shape, motion, ramp }: ShapeOptions): () => void {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  canvas.className = "block size-full";
  host.append(canvas);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palette = Uint32Array.from({ length: 256 }, (_, i) => {
    const [r, g, b] = ramp(i / 255);
    return ((b << 16) | (g << 8) | r) >>> 0;
  });

  let size = 0; // canvas pixels
  let image = context.createImageData(1, 1);
  let pixels = new Uint32Array(image.data.buffer);
  let grain = getTile(1);
  let strength = GRAIN;
  let onScreen = false;
  let over = false;
  let stale = false;
  let time = recallTime(host, shape) ?? STILL;
  let lastFrame = 0;
  let row = -1; // the next row to draw; -1 between pictures
  let points: number = POINTS.length;
  let shadeAt = SHAPES[shape](time);

  function drawRow(y: number) {
    const unit = 2 / size; // shapes run from -1 to 1
    setPointSize(unit);
    const grainRow = (y & WRAP) * TILE;
    for (let x = 0; x < size; x++) {
      let covered = 0;
      let light = 0;
      for (let i = 0; i < points; i++) {
        const [dx, dy] = POINTS[i];
        const shade = shadeAt((x + dx + 0.5) * unit - 1, (y + dy + 0.5) * unit - 1);
        const part = coverage();
        covered += part;
        light += shade * part;
      }
      const shade = (covered ? light / covered : 0) + strength * grain[grainRow | (x & WRAP)];
      const color = palette[Math.min(255, Math.max(0, (shade * 255) | 0))];
      pixels[y * size + x] = (color | (((covered / points) * 255) << 24)) >>> 0;
    }
  }

  function step(now: number, deadline: number) {
    if (!size || !onScreen) return false;
    if (row < 0) {
      const moving = motion === "hover" && over && !reduced.matches;
      if (moving) {
        if (lastFrame && now - lastFrame < FRAME_MS - 2) return true;
        if (lastFrame) time = (time + Math.min(0.1, (now - lastFrame) / 1000)) % LOOP;
        lastFrame = now;
      } else if (!stale) return false;
      points = moving ? 2 : POINTS.length;
      shadeAt = SHAPES[shape](time);
      stale = false;
      row = 0;
    }
    for (; row < size; row++) {
      if ((row & 7) === 0 && performance.now() >= deadline) return true;
      drawRow(row);
    }
    row = -1;
    context?.putImageData(image, 0, 0);
    if (motion === "still") {
      const known = stillsFor(ramp);
      if (known.size >= MOST_STILLS) known.delete(known.keys().next().value!);
      known.set(`${shape} ${size}`, image);
    }
    return true;
  }

  const painter: Painter = { step };
  const redraw = () => {
    stale = true;
    row = -1;
    run(painter);
  };

  const resize = new ResizeObserver(() => {
    const density = window.devicePixelRatio >= 1.5 ? 2 : 1;
    const next = host.clientWidth * density;
    if (!next || next === size) return;
    size = canvas.width = canvas.height = next;
    const still = motion === "still" && stillsFor(ramp).get(`${shape} ${size}`);
    if (still) {
      stale = false;
      row = -1;
      context.putImageData(still, 0, 0);
      return;
    }
    image = context.createImageData(size, size);
    pixels = new Uint32Array(image.data.buffer);
    grain = getTile(Math.max(1, SPECK * density));
    // Specks are larger on a coarse screen, so they get a little less.
    strength = density > 1 ? GRAIN : GRAIN * 0.75;
    redraw();
  });
  resize.observe(host);
  const visibility = new IntersectionObserver(
    (entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      lastFrame = 0;
      if (onScreen) run(painter);
    },
    { rootMargin: "100px" },
  );
  visibility.observe(host);
  const unwatch =
    motion === "hover"
      ? watchHover(host, (value) => {
          over = value;
          lastFrame = 0;
          if (over) run(painter);
        })
      : () => {};

  return () => {
    stop(painter);
    if (motion === "hover") rememberTime(host, shape, time);
    unwatch();
    resize.disconnect();
    visibility.disconnect();
    canvas.remove();
  };
}
