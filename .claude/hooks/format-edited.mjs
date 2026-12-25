// PostToolUse hook (.claude/settings.json): formats and lints the file Claude just edited. What
// ESLint can't fix goes back to Claude: exit code 2 shows it stderr.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { isAbsolute, join, relative } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path;
const inside = file ? relative(root, file) : "";

const run = (bin, args) =>
  spawnSync(process.execPath, [join(root, "node_modules", bin), ...args], {
    cwd: root,
    encoding: "utf8",
  });

// Outside the repo, deleted, or before `pnpm install`: nothing to do.
if (
  !inside ||
  inside.startsWith("..") ||
  isAbsolute(inside) ||
  !existsSync(file) ||
  !existsSync(join(root, "node_modules"))
) {
  process.exit(0);
}

const format = run("prettier/bin/prettier.cjs", ["--write", "--ignore-unknown", file]);
let problems = format.status === 0 ? "" : format.stderr;

if (/\.(ts|tsx|js|mjs|cjs)$/.test(file)) {
  const lint = run("eslint/bin/eslint.js", ["--fix", "--no-warn-ignored", file]);
  if (lint.status !== 0) problems += lint.stdout + lint.stderr;
}

if (problems) {
  process.stderr.write(problems);
  process.exit(2);
}
