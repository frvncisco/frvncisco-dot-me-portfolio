import assert from "node:assert/strict";
import { test } from "node:test";
import { LOOP } from "./art.ts";
import { coverage, setPointSize, SHAPES } from "./shapes.ts";

const points = Array.from({ length: 900 }, (_, i) => [
  ((i % 30) - 14.5) / 14.5,
  (Math.floor(i / 30) - 14.5) / 14.5,
]);

for (const [name, shape] of Object.entries(SHAPES)) {
  test(`${name} is cut out, stays between 0 and 1.3 and repeats after one loop`, () => {
    setPointSize(0.01);
    const start = shape(3);
    const later = shape(3 + LOOP);
    let inside = 0;
    for (const [x, y] of points) {
      const shade = start(x, y);
      const covered = coverage();
      // The painter holds the shade to 1. The metal shapes go a little over at their brightest.
      assert.ok(shade >= 0 && shade <= 1.3, `${shade} at ${x}, ${y}`);
      assert.ok(covered >= 0 && covered <= 1);
      if (covered === 0) assert.equal(shade, 0);
      else inside++;
      assert.ok(Math.abs(shade - later(x, y)) < 1e-6);
    }
    assert.ok(inside > 40 && inside < 860, `${inside} of 900 points inside`);
  });
}
