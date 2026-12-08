import assert from "node:assert/strict";
import { test } from "node:test";
import { cn } from "./utils.ts";

const SIZES = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "menu",
  "lead",
  "body-lg",
  "body",
  "small",
  "caption",
  "button",
  "label",
  "meta",
  "code",
  "wordmark",
];

test("keeps a type-scale size next to a text color, in either order", () => {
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
