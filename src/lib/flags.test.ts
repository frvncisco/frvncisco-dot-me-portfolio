import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { FEATURE_FLAGS } from "./flags.ts";

// .storybook/main.ts turns each flag on as FEATURE_<KEY>, so the name has to follow the key.
test("each flag is read from FEATURE_<KEY>", () => {
  const source = readFileSync(new URL("./flags.ts", import.meta.url), "utf8");
  for (const key of Object.keys(FEATURE_FLAGS)) {
    assert.match(source, new RegExp(`${key}: process\\.env\\.FEATURE_${key.toUpperCase()} ===`));
  }
});

test(".env.example lists every flag", () => {
  const example = readFileSync(new URL("../../.env.example", import.meta.url), "utf8");
  for (const key of Object.keys(FEATURE_FLAGS)) {
    assert.match(example, new RegExp(`^FEATURE_${key.toUpperCase()}=`, "m"));
  }
});
