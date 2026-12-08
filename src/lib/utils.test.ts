import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { cn } from "./utils.ts";

// Read from the CSS, so a size added there but not registered in cn() fails here.
const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const SIZES = new Set([...css.matchAll(/--text-([a-z0-9]+(?:-[a-z0-9]+)*):/g)].map((m) => m[1]));

test("keeps a type-scale size next to a text color, in either order", () => {
  assert.ok(SIZES.size > 0, "found no --text-* tokens in globals.css");
  for (const size of SIZES) {
    const sizeFirst = `text-${size} text-muted-foreground`;
    const colorFirst = `text-muted-foreground text-${size}`;
    assert.equal(cn(sizeFirst), sizeFirst);
    assert.equal(cn(colorFirst), colorFirst);
  }
});

// Separate arguments: Prettier's Tailwind plugin reorders classes within one string.
test("a later size replaces an earlier one", () => {
  assert.equal(cn("text-sm", "text-display"), "text-display");
  assert.equal(cn("text-display", "text-body"), "text-body");
});

test("the chip radius conflicts with the other radii", () => {
  assert.equal(cn("rounded-lg", "rounded-chip"), "rounded-chip");
});
