import assert from "node:assert/strict";
import { test } from "node:test";
import { themeColors } from "../theme-colors.ts";
import { createRamp, parseHex, toHex, type Rgb } from "./ramp.ts";

const luminance = (color: Rgb) => {
  const [r, g, b] = color.map((channel) => {
    const v = channel / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: Rgb, b: Rgb) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};

test("parseHex and toHex undo each other", () => {
  assert.equal(toHex(parseHex("#c6a8ee")), "#c6a8ee");
  assert.equal(toHex([0, 10, 255]), "#000aff");
});

test("the ramp only gets lighter, for any two colors", () => {
  for (const [core, accent] of [
    ["#c6a8ee", "#f8bb85"],
    ["#4c55a8", "#ef8fba"],
    ["#47b150", "#47b150"],
  ]) {
    const ramp = createRamp(parseHex(core), parseHex(accent));
    let last = 0;
    for (let shade = 0; shade <= 1; shade += 0.05) {
      const now = luminance(ramp(shade));
      assert.ok(now >= last - 0.002, `${core} to ${accent} gets darker at ${shade}`);
      last = now;
    }
  }
});

// Behind the words the picture is dimmed to 14% of its light, and grain adds up to .07 to that.
test("text stays readable on the quiet part of the art", () => {
  const ramp = createRamp(
    parseHex(themeColors["dusk-lavender"]),
    parseHex(themeColors["dusk-amber"]),
  );
  assert.ok(contrast(parseHex(themeColors.foreground), ramp(0.21)) > 7);
});
