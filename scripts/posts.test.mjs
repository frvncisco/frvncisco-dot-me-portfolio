import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// The page renders the title as its h1, so a post's own headings start at ##.
test("no post has a top-level heading", () => {
  for (const file of readdirSync("content", { recursive: true })) {
    if (!file.endsWith(".mdx")) continue;
    const prose = readFileSync(`content/${file}`, "utf8").replace(/^(```|~~~)[\s\S]*?^\1/gm, "");
    assert.doesNotMatch(prose, /^(# |<h1\b)/m, `content/${file} has a top-level heading`);
  }
});
