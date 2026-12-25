import assert from "node:assert/strict";
import { test } from "node:test";
import { findRawValues } from "./raw-values.mjs";

const values = (source) => findRawValues(source).map(({ value }) => value);

test("finds colors in every form", () => {
  for (const [source, value] of [
    ['color: "#1c1928"', "#1c1928"],
    ["border: 1px solid #333;", "#333"],
    ['"rgba(0, 0, 0, 0.5)"', "rgba("],
    ["bg-[oklch(0.5_0.1_300)]", "oklch("],
    ['"hover:bg-black/90"', "bg-black"],
    ['"text-white"', "text-white"],
    ['"border-t-red-500"', "border-t-red-500"],
  ]) {
    assert.deepEqual(values(source), [value], source);
  }
});

test("finds type sizes and radii outside the scale", () => {
  const source = '"text-sm md:text-[13px] rounded-xl rounded-t-[10px]"';
  assert.deepEqual(values(source).sort(), [
    "rounded-t-[10px]",
    "rounded-xl",
    "text-[13px]",
    "text-sm",
  ]);
});

test("leaves tokens alone", () => {
  const source = `"bg-background text-muted-foreground text-body rounded-md rounded-lg rounded-full
    bg-dusk-rose text-dusk-amber color-mix(in_srgb,var(--background)_62%,transparent) href=#content"`;
  assert.deepEqual(values(source), []);
});

test("ignores comments but keeps line numbers and code after a URL", () => {
  const source = `// see PR #123
/* and #456
   too */
const a = "https://example.com"; const b = "#fff";`;
  assert.deepEqual(
    findRawValues(source).map(({ line, value }) => [line, value]),
    [[4, "#fff"]],
  );
});

test("finds shadcn colors that have no token, and dark mode", () => {
  assert.deepEqual(values('"bg-accent text-card-foreground border-input"'), [
    "bg-accent",
    "text-card-foreground",
    "border-input",
  ]);
  assert.deepEqual(values('"dark:bg-muted"'), ["dark:"]);
  assert.deepEqual(values(".dark { color: red }"), [".dark"]);
  // Real tokens, variant names and object keys stay allowed.
  assert.deepEqual(values('"text-accent-text bg-muted" variant="secondary" { dark: value }'), []);
});
