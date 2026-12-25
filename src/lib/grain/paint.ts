import {
  LOOP,
  PICTURES,
  SETTLE,
  quietMask,
  settle,
  type Center,
  type PictureName,
  type Quiet,
  type Shade,
  type Words,
} from "./art.ts";
import { recallTime, rememberTime, run, stop, watchHover, type Painter } from "./clock.ts";
import type { Rgb } from "./ramp.ts";
import { getTile, TILE } from "./speckle.ts";

export type GrainOptions = {
  picture: PictureName;
  center: Center;
  /** Dims the picture behind the words, which are the sibling marked `data-quiet`. */
  quiet?: Quiet;
  /** `once` plays on its own, then rests. `hover` plays under the pointer. Less motion stills both. */
  motion: "still" | "once" | "hover";
  /** The size of the forms. At 1 they suit a full-width picture. */
  scale: number;
  ramp: (shade: number) => Rgb;
};

const WRAP = TILE - 1;
const FRAME_MS = 33; // about 30 pictures a second
const EDGE_STEP = 0.04; // neighbors that differ by more than this have an edge between them
// Spread so that an edge at any angle crosses them one by one. In samples.
const EDGE_POINTS = [
  [0.09, -0.28],
  [-0.09, 0.28],
  [0.47, 0.09],
  [-0.28, -0.47],
  [-0.47, 0.47],
  [-0.66, -0.09],
  [0.28, 0.66],
  [0.66, -0.66],
] as const;
const MAX_PIXELS = 8e6;
const SLOW_MS = 40;
const TOO_SLOW_MS = 64; // under about eight pictures a second looks broken
const GRAIN = 0.35;
const SPECK = 0.75; // CSS pixels

// The grain in palette steps, one for each density. Every picture shares it, because converting the
// tile for each one blocked a slow phone for hundreds of milliseconds.
const grains = new Map<number, Int8Array<ArrayBuffer>>();

function grainFor(density: number) {
  let steps = grains.get(density);
  if (!steps) {
    // Specks are larger on a coarse screen, so they get a little less.
    const strength = 255 * (density > 1 ? GRAIN : GRAIN * 0.75);
    const tile = getTile(Math.max(1, SPECK * density));
    steps = Int8Array.from(tile, (v) => Math.round(v * strength));
    grains.set(density, steps);
  }
  return steps;
}

/**
 * Draws a picture on a canvas inside `host` and keeps it running while it's on screen. Returns the
 * cleanup.
 */
export function mountGrain(host: HTMLElement, options: GrainOptions): () => void {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const { quiet, motion, scale } = options;
  const wordsElement = quiet && host.parentElement?.querySelector("[data-quiet]");
  if (!context || (quiet && !wordsElement)) return () => {};
  canvas.className = "block size-full";
  host.append(canvas);

  const picture = PICTURES[options.picture];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Shades run from -128 to 383, so grain can push one past either end without a check.
  const palette = new Uint32Array(512);
  for (let i = 0; i < 512; i++) {
    const [r, g, b] = options.ramp(Math.min(255, Math.max(0, i - 128)) / 255);
    palette[i] = ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
  }

  let width = 0; // canvas pixels
  let height = 0;
  let density = 1; // canvas pixels per CSS pixel
  let words: Words = { right: 0, top: 0 };
  let image = context.createImageData(1, 1);
  let pixels = new Uint32Array(image.data.buffer);
  let grain = new Int8Array(0);
  let rows: Float32Array[] = [];
  let rowAt = [-1, -1, -1];
  let smoothed = new Float32Array(0);
  let above = new Int16Array(0);
  let below = new Int16Array(0);

  let onScreen = false;
  let over = false; // the pointer or the focus is on it
  let stale = false; // needs a redraw even if nothing moves
  let running = false;
  let coarse = false; // the last picture was the quick version
  const lastTime = motion === "hover" ? recallTime(host, options.picture) : undefined;
  let time = lastTime ?? picture.still;
  let played = 0; // seconds of movement so far
  let lastFrame = 0;
  let row = -1; // the next row to draw; -1 between pictures
  let block = 1; // canvas pixels per sample
  let cost = 0;
  let slow = false;
  let strikes = 0;
  let gaveUp = false; // too slow a device: hold the still
  let picturesAt: (time: number) => Shade = () => () => 0;
  let shadeAt: Shade = () => 0;
  let mask: Shade = () => 1;

  const canMove = () =>
    (motion === "hover" ? over : motion === "once" && played < SETTLE) &&
    onScreen &&
    !gaveUp &&
    !reduced.matches;
  // Once a picture has moved, it keeps the look it moves with. A sharper redraw would be a flash.
  const keepsLook = () => motion === "once" || played > 0 || lastTime !== undefined;

  function samplesAt(y: number) {
    const slot = Math.ceil(y / block) % 3;
    const samples = rows[slot];
    if (rowAt[slot] !== y) {
      rowAt[slot] = y;
      const count = Math.ceil(width / block) + 1;
      for (let i = 0; i < count; i++) samples[i] = shadeAt(Math.min(i * block, width - 1), y);
    }
    return samples;
  }

  // One row of samples, with the hard edges averaged over eight points so they aren't jagged. The
  // points reach a little past the sample, which hides the steps between samples. Only edges pay.
  function smoothRow(y: number) {
    const middle = samplesAt(y);
    const up = samplesAt(Math.max(0, y - block));
    const down = samplesAt(Math.min(height - 1, y + block));
    const count = Math.ceil(width / block) + 1;
    const reach = block > density ? block * 1.35 : block; // wider when samples are far apart
    for (let i = 0; i < count; i++) {
      const value = middle[i];
      const left = i > 0 ? middle[i - 1] : value;
      const right = i < count - 1 ? middle[i + 1] : value;
      const onEdge =
        Math.abs(value - left) > EDGE_STEP ||
        Math.abs(value - right) > EDGE_STEP ||
        Math.abs(value - up[i]) > EDGE_STEP ||
        Math.abs(value - down[i]) > EDGE_STEP;
      if (!onEdge) {
        smoothed[i] = value;
        continue;
      }
      const x = Math.min(i * block, width - 1);
      let sum = 0;
      for (const [dx, dy] of EDGE_POINTS) sum += shadeAt(x + dx * reach, y + dy * reach);
      smoothed[i] = sum / EDGE_POINTS.length;
    }
    return smoothed;
  }

  function sampleInto(target: Int16Array, y: number) {
    const samples = smoothRow(y);
    const count = Math.ceil(width / block) + 1;
    for (let i = 0; i < count; i++) {
      target[i] = 128 + Math.min(255, Math.max(0, (samples[i] * 255) | 0));
    }
  }

  // Samples sit `block` pixels apart and are blended between; the grain is always at full detail.
  function drawRow(y: number) {
    const count = Math.ceil(width / block) + 1;
    const offset = y % block;
    if (offset === 0) {
      [above, below] = [below, above];
      if (y === 0) sampleInto(above, 0);
      sampleInto(below, Math.min(y + block, height - 1));
    }
    const grainRow = (y & WRAP) * TILE;
    let at = y * width;
    const blend = (i: number) => (above[i] * (block - offset) + below[i] * offset) / block;
    let next = blend(0);
    for (let i = 1, x = 0; i < count; i++) {
      const shade = next;
      next = blend(i);
      const change = (next - shade) / block;
      // A still also has less grain behind the words. A moving picture doesn't, not even once it
      // rests: any change at that moment would show as a flash.
      const strength = motion !== "still" ? 1 : 0.4 + 0.6 * mask(x / density, y / density);
      for (let step = 0; step < block && x < width; step++, x++) {
        pixels[at++] =
          palette[(shade + change * step + strength * grain[grainRow | (x & WRAP)]) | 0];
      }
    }
  }

  function startPicture() {
    const box = { width: width / density, height: height / density };
    const shade = picturesAt(time);
    mask = quiet ? quietMask(quiet, box, words) : () => 1;
    const unit = density * scale;
    shadeAt = (x, y) => shade(x / unit, y / unit) * mask(x / density, y / density);
    rowAt = [-1, -1, -1];
    row = 0;
    cost = 0;
    stale = false;
  }

  function step(now: number, deadline: number) {
    if (!width || !onScreen) return false;
    if (row < 0) {
      running = canMove();
      if (running) {
        if (lastFrame && now - lastFrame < FRAME_MS - 2) return true;
        if (cost > SLOW_MS && !stale) {
          if (slow && cost > TOO_SLOW_MS && ++strikes > 3) {
            gaveUp = true;
            return true;
          }
          slow = true;
        } else strikes = 0;
        const elapsed = lastFrame ? Math.min(0.1, (now - lastFrame) / 1000) : 0;
        lastFrame = now;
        played += elapsed;
        time = motion === "once" ? settle(picture, played) : (time + elapsed * picture.pace) % LOOP;
        block = slow ? density * 2 : density;
      } else if (stale) {
        // A quick pass first.
        block = slow ? density * 2 : density;
      } else if (coarse && !keepsLook()) {
        block = 1; // then the same still in full detail
      } else {
        lastFrame = 0;
        return false;
      }
      coarse = block > 1;
      startPicture();
    }
    const started = performance.now();
    for (; row < height; row++) {
      if ((row & 7) === 0 && performance.now() >= deadline) {
        cost += performance.now() - started;
        return true;
      }
      drawRow(row);
    }
    cost += performance.now() - started;
    row = -1;
    context?.putImageData(image, 0, 0);
    return true;
  }

  const painter: Painter = { step };
  const redraw = () => {
    stale = true;
    row = -1;
    run(painter);
  };
  const restart = () => {
    time = picture.still;
    played = 0;
    lastFrame = 0;
    redraw();
  };

  function measure() {
    const box = host.getBoundingClientRect();
    const inner = wordsElement?.getBoundingClientRect();
    if (inner) words = { right: inner.right - box.left, top: inner.top - box.top };

    density = window.devicePixelRatio >= 1.5 ? 2 : 1;
    if (host.clientWidth * host.clientHeight * density * density > MAX_PIXELS) density = 1;
    const nextWidth = host.clientWidth * density;
    const nextHeight = host.clientHeight * density;
    if (nextWidth && nextHeight && (nextWidth !== width || nextHeight !== height)) {
      width = canvas.width = nextWidth;
      height = canvas.height = nextHeight;
      picturesAt = picture.prepare(
        { width: width / density / scale, height: height / density / scale },
        options.center,
      );
      image = context!.createImageData(width, height);
      pixels = new Uint32Array(image.data.buffer);
      rows = [0, 1, 2].map(() => new Float32Array(width + 2));
      smoothed = new Float32Array(width + 2);
      above = new Int16Array(width + 2);
      below = new Int16Array(width + 2);
      grain = grainFor(density);
    }
    redraw();
  }

  // The first call of each observer comes right after observe(), so nothing else starts the picture.
  const resize = new ResizeObserver(measure);
  resize.observe(host);
  if (wordsElement) resize.observe(wordsElement);
  const visibility = new IntersectionObserver(
    (entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      lastFrame = 0;
      if (onScreen) redraw();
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
  reduced.addEventListener("change", restart);

  return () => {
    stop(painter);
    if (motion === "hover" && keepsLook()) rememberTime(host, options.picture, time);
    unwatch();
    resize.disconnect();
    visibility.disconnect();
    reduced.removeEventListener("change", restart);
    canvas.remove();
  };
}
