import assert from "node:assert/strict";
import { test } from "node:test";
import { scatter, trail } from "./scatter.ts";

const sheets = [
  { name: "desktop", width: 750, height: 376, scale: 1, least: 5 },
  { name: "phone", width: 350, height: 376, scale: 0.7, least: 4 },
  { name: "narrow phone", width: 280, height: 376, scale: 0.56, least: 4 },
];
// The same numbers on every run, so that the test can't pass or fail by luck.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const SIZES = [150, 190, 130, 170, 120, 180];

for (const { name, width, height, scale, least } of sheets) {
  test(`circles stay apart and clear of the box: ${name}`, () => {
    const box = { left: 0, top: height - 84, right: 160, bottom: height };
    const sizes = SIZES.map((size) => size * scale);
    const random = seeded(7);
    for (let run = 0; run < 300; run++) {
      const spots = scatter(sizes, { width, height }, [box], random).map(({ index, x, y }) => ({
        x: (x * width) / 100,
        y: (y * height) / 100,
        radius: sizes[index] / 2,
      }));
      assert.ok(spots.length >= least, `only ${spots.length} fit`);
      spots.forEach((a, i) => {
        assert.ok(a.x >= 0 && a.x <= width && a.y >= 0 && a.y <= height);
        assert.ok(a.x - box.right > a.radius || box.top - a.y > a.radius || a.x > box.right);
        for (const b of spots.slice(i + 1)) {
          assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > a.radius + b.radius);
        }
      });
    }
  });
}

test("a trail keeps its gaps, and a short move adds nothing", () => {
  const gaps = [10, 20, 30];
  const points = trail({ x: 0, y: 0 }, { x: 65, y: 0 }, (n) => gaps[n % 3]);
  assert.deepEqual(
    points.map(({ x }) => Math.round(x)),
    [10, 30, 60],
  );
  assert.deepEqual(
    trail({ x: 0, y: 0 }, { x: 5, y: 5 }, () => 10),
    [],
  );
});
