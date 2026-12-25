export type Spot = { index: number; x: number; y: number };
/** An area to keep clear, in pixels from the left and the top. */
export type Box = { left: number; top: number; right: number; bottom: number };

const GAP = 8; // least room between two circles, and between a circle and a box
const TRIES = 200;
const LAYOUTS = 8; // an unlucky start leaves no room for the rest, so it starts over
const CHOICES = 6; // more spreads them more evenly, fewer leaves more to chance

/**
 * Finds random places for circles on a sheet, apart from each other and from `boxes`. They may hang
 * over the edge a little. The places are in percent of the sheet. A circle that doesn't fit is left
 * out; `index` says which one each place is for.
 */
export function scatter(
  sizes: number[],
  sheet: { width: number; height: number },
  boxes: Box[],
  random: () => number = Math.random,
): Spot[] {
  let fullest: Spot[] = [];
  for (let i = 0; i < LAYOUTS && fullest.length < sizes.length; i++) {
    const spots = layOut(sizes, sheet, boxes, random);
    if (spots.length > fullest.length) fullest = spots;
  }
  return fullest;
}

function layOut(
  sizes: number[],
  sheet: { width: number; height: number },
  boxes: Box[],
  random: () => number,
): Spot[] {
  const placed: { index: number; x: number; y: number; radius: number }[] = [];
  sizes.forEach((size, index) => {
    const radius = size / 2;
    const inset = radius * 0.6;
    let best: { x: number; y: number; room: number } | null = null;
    let choices = 0;
    for (let i = 0; i < TRIES && choices < CHOICES; i++) {
      const x = inset + random() * (sheet.width - 2 * inset);
      const y = inset + random() * (sheet.height - 2 * inset);
      const meetsBox = boxes.some(({ left, top, right, bottom }) => {
        const besideX = Math.max(left - x, 0, x - right);
        const besideY = Math.max(top - y, 0, y - bottom);
        return Math.hypot(besideX, besideY) < radius + GAP;
      });
      if (meetsBox) continue;
      const room = Math.min(
        ...placed.map((other) => Math.hypot(x - other.x, y - other.y) - other.radius - radius),
      );
      if (room < GAP) continue;
      choices++;
      if (!best || room > best.room) best = { x, y, room };
    }
    if (best) placed.push({ index, x: best.x, y: best.y, radius });
  });
  return placed.map(({ index, x, y }) => ({
    index,
    x: (x / sheet.width) * 100,
    y: (y / sheet.height) * 100,
  }));
}

type Point = { x: number; y: number };

/**
 * Points along the way from one place to another, `gapAt(n)` before the nth of them. What is left
 * of the way is shorter than the next gap, so go on from the last point.
 */
export function trail(from: Point, to: Point, gapAt: (n: number) => number): Point[] {
  const points: Point[] = [];
  let at = from;
  for (;;) {
    const gap = gapAt(points.length);
    const left = Math.hypot(to.x - at.x, to.y - at.y);
    if (!(gap > 0) || left < gap) return points;
    at = { x: at.x + ((to.x - at.x) * gap) / left, y: at.y + ((to.y - at.y) * gap) / left };
    points.push(at);
  }
}
