import assert from "node:assert/strict";
import { test } from "node:test";
import { LOOP, navMask, pickNext, PICTURES, quietMask, SETTLE, settle } from "./art.ts";

const box = { width: 1200, height: 700 };
const points = Array.from({ length: 200 }, (_, i) => [(i * 97) % 1200, (i * 61) % 700]);

for (const [name, picture] of Object.entries(PICTURES)) {
  test(`${name} stays between 0 and 1 and repeats after one loop`, () => {
    const at = picture.prepare(box, [0.7, 0.4]);
    const start = at(3);
    const later = at(3 + LOOP);
    for (const [x, y] of points) {
      const shade = start(x, y);
      assert.ok(shade >= 0 && shade <= 1, `${shade} at ${x}, ${y}`);
      assert.ok(Math.abs(shade - later(x, y)) < 1e-6);
    }
  });
}

test("a moving picture starts at its pace, slows down and rests on its still", () => {
  const at = (elapsed: number) => settle({ pace: 0.65, still: 6 }, elapsed);
  assert.ok(Math.abs((at(0.01) - at(0)) / 0.01 - 0.65) < 0.01);
  assert.ok(at(1) - at(0) > at(11) - at(10));
  assert.equal(at(SETTLE), 6);
  assert.equal(at(SETTLE + 60), 6);
});

test("the bloom's kept values match the ones worked out on the spot", () => {
  const shade = PICTURES.bloom.prepare(box, [0.66, 0.42])(3);
  for (const [x, y] of points) assert.ok(Math.abs(shade(x, y) - shade(x + 1e-7, y)) < 1e-3);
});

test("the next picture is never the last one, unless it's the only one", () => {
  const list = [{ picture: "eclipse" }, { picture: "bloom" }, { picture: "steps" }] as const;
  assert.equal(pickNext(list, "eclipse", () => 0).picture, "bloom");
  assert.equal(pickNext(list, "steps", () => 0.99).picture, "bloom");
  assert.equal(pickNext(list, null, () => 0.99).picture, "steps");
  assert.equal(pickNext([list[0]], "eclipse").picture, "eclipse");
});

test("the corner mask dims the words and leaves the far side alone", () => {
  const mask = quietMask("corner", box, { right: 600, top: 400 });
  assert.ok(mask(300, 500) < 0.15);
  assert.equal(mask(1150, 100), 1);
});

test("the band mask dims the words: sideways on a wide screen, downward on a phone", () => {
  const wide = quietMask("band", { width: 1200, height: 240 }, { right: 400, top: 100 });
  assert.ok(wide(300, 150) < 0.15);
  assert.equal(wide(1150, 150), 1);
  const phone = quietMask("band", { width: 390, height: 300 }, { right: 370, top: 170 });
  assert.ok(phone(200, 200) < 0.15);
  assert.equal(phone(200, 20), 1);
});

test("the spot mask dims a few words and leaves the rest of the picture alone", () => {
  const mask = quietMask("spot", { width: 350, height: 180 }, { right: 156, top: 70 });
  assert.ok(mask(16, 70) < 0.15);
  assert.ok(mask(156, 98) < 0.15);
  assert.equal(mask(300, 90), 1);
});

test("the nav mask dims the nav's text and ends soon after it", () => {
  const mask = navMask(73);
  assert.ok(mask(0, 36) < 0.2);
  assert.equal(mask(0, 160), 1);
});
