import assert from "node:assert/strict";
import { test } from "node:test";
import { LOOP, navMask, PICTURES, quietMask, SETTLE, settle } from "./art.ts";

const box = { width: 1200, height: 700 };
const points = Array.from({ length: 200 }, (_, i) => [(i * 97) % 1200, (i * 61) % 700]);

for (const [name, picture] of Object.entries(PICTURES)) {
  test(`${name} stays between 0 and 1 and repeats after one loop`, () => {
    const start = picture.shadeAt(3, box, [0.7, 0.4]);
    const later = picture.shadeAt(3 + LOOP, box, [0.7, 0.4]);
    for (const [x, y] of points) {
      const shade = start(x, y);
      assert.ok(shade >= 0 && shade <= 1, `${shade} at ${x}, ${y}`);
      assert.ok(Math.abs(shade - later(x, y)) < 1e-6);
    }
  });
}

test("a moving picture starts at its pace, slows down and rests on its still", () => {
  const picture = PICTURES.eclipse;
  const at = (elapsed: number) => settle(picture, elapsed);
  assert.ok(Math.abs((at(0.01) - at(0)) / 0.01 - picture.pace) < 0.01);
  assert.ok(at(1) - at(0) > at(11) - at(10));
  assert.equal(at(SETTLE), picture.still);
  assert.equal(at(SETTLE + 60), picture.still);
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

test("the nav mask dims the nav's text and ends soon after it", () => {
  const mask = navMask(73);
  assert.ok(mask(0, 36) < 0.2);
  assert.equal(mask(0, 160), 1);
});
