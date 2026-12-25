---
paths:
  - "src/**/*.{ts,tsx}"
  - "content-collections.ts"
---

# Code style and quality

`pnpm lint`, `pnpm format`, `pnpm typecheck` and `pnpm tokens:check` enforce most of the style. These are the parts they can't:

- Prefer explicit types for data shapes (see `HistoryEntry` in `src/data/resume.tsx`), and don't add casts.
- Import generated blog data from `content-collections`.
- Components are server components by default. Add `"use client"` only when you need state, effects, refs or browser APIs, and keep the client boundary as small as possible.
- Prefer existing building blocks (`src/components/ui`, `src/components/magicui`) over adding a dependency. Add shadcn components with the shadcn CLI.
- No commented-out blocks. Comments explain why, not what.
- When a commit only reformats, add its SHA to `.git-blame-ignore-revs`.
