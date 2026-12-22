import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { absoluteUrl, cn, formatDate } from "./utils.ts";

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

// A frontmatter date is UTC midnight; formatting in the local zone would show the day before
// anywhere west of Greenwich. CI runs in UTC, so the zone is set here or this could never fail.
test("formatDate shows the written day in a zone west of Greenwich", () => {
  const zone = process.env.TZ;
  process.env.TZ = "America/Los_Angeles";
  try {
    assert.equal(formatDate("2025-01-01"), "January 1, 2025");
    assert.equal(formatDate(new Date("2025-12-31T23:59:59Z")), "December 31, 2025");
  } finally {
    if (zone === undefined) delete process.env.TZ;
    else process.env.TZ = zone;
  }
});

test("absoluteUrl prefixes only site-relative paths", () => {
  assert.equal(absoluteUrl("/og.png", "https://example.com"), "https://example.com/og.png");
  assert.equal(
    absoluteUrl("https://cdn.example.org/a.png", "https://example.com"),
    "https://cdn.example.org/a.png",
  );
});
