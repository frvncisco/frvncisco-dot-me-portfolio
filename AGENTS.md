# Portfolio site (heyfrancisco.sh)

Instructions for AI coding agents working in this repository. `CLAUDE.md` imports this file and holds the map of which doc has what, for any agent. Read that map before looking for information.

Only rules and traps live here. Descriptions live in the docs on the map.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Nightframe

- **Nightframe wins** over this code, Penpot and every older handoff. Penpot follows it. If the code and Nightframe disagree, fix the code; if Nightframe is wrong or silent, change Nightframe first.
- To change a value: change it in Nightframe, copy its `project/tokens.json` over `design/nightframe/tokens.json`, run `pnpm tokens`. No CSS by hand, and never edit `src/app/tokens.css` or `src/lib/theme-colors.ts`. A new type style also needs its name in `cn()` (`src/lib/utils.ts`; a test fails until it has one).
- The site keeps shadcn's names for nine colors (the map is at the top of `scripts/tokens.mjs`). shadcn's `accent`, `card`, `popover`, `secondary`, `input` and `destructive` don't exist, so swap them for tokens when you add one of its components.

## Before calling work done

- Run `pnpm check` with `next dev` stopped. The steps are in `.claude/rules/testing.md`.
- Put Node 24 on PATH first. Without the `packageManager` pin, corepack falls back to pnpm 12, which the corepack in Node 24.2 can't run.
- Open pull requests against `dev`. Never push to `dev` or `main`.
- Check the group in `BACKLOG.md` before working in an area, and delete an entry when it's done.
- The repository is public. Never commit secrets, `.env*` files (except `.env.example`) or a phone number, including inside `public/resume.pdf`.

## Traps

### Flags, URLs and the launch lock

- With `FEATURE_BLOG` off, hidden posts must not leak titles: post `generateMetadata` returns nothing, and the writings `opengraph-image` routes call `notFound()` before `renderOg`, whose `try`/`catch` would turn it into a 500.
- A flag's variable must be `FEATURE_<KEY>`: `.storybook/main.ts` turns on every flag by name.
- Build absolute links from `siteUrl` (`src/lib/site-url.ts`), not `DATA.url`.
- `public/coming-soon.html` repeats the theme colors, type scale, shell and nav sizes, dusk colors, email and social links by hand. Change it with `tokens.css` and `resume.tsx` (the check covers only the colors).

### Type and layout

- Type tokens (`text-body`, `text-display`) set size, line height, tracking and weight, never family. Add `font-heading` or `font-mono` where the scale says so.
- Fraunces' optical size is pinned at 72 through `--font-heading--font-variation-settings`; `font-name` (the wordmark) leaves it automatic. Social cards need the static `.ttf` files: satori reads neither woff2 nor variable axes.
- `.storybook/preview.tsx` repeats the font setup from `layout.tsx`. Change both together.
- Use `--nav-height-now` and `--nav-offset` instead of typing nav sizes. Line text up with the column on full-width elements with `page-inset`.
- Nothing lies behind the nav bar or its button: no strip, fade or dimmed art.
- Don't put `filter`, `opacity` or `BlurFade` on the nav bar or around it: that breaks its `backdrop-filter`.
- Page titles have no entrance fade: text that starts invisible drops Lighthouse to the 80s.
- Keep the scroll lock in `ui/sheet.tsx`'s overlay.
- Tailwind v4 is configured in CSS (`globals.css`). There is no `tailwind.config.ts`; the empty `tailwind.config` in `components.json` is on purpose.

### Components

- One `primary` button per view, besides the one in the nav; `secondary` is the default. Use `asChild` with `<a>` or `<Link>` for navigation.
- No link points at `#`: leave out what has no destination yet.
- Every link that leaves the site is an `OutLink`. There is no Contact page: the nav button goes to `/about`.
- High contrast mode drops backgrounds and shadows, so anything drawn with them needs a `forced-colors:` rule. Keep it when you change one.
- Dark only: no toggle, `.dark` class or `dark:` variant. A color that should follow About's page theme is `tint`.
- Put all text on grain art inside the sibling marked `data-quiet`; it keeps contrast above 4.5:1. Port another pattern into `lib/grain/art.ts` only when a page needs it.
- Home's art has no pause button, and the song preview has no Apple badge or credit line. Both are Francisco's choice: don't add them.

### About page

- `nextJob` in `resume.tsx` is the card shown while Francisco is looking for work. Set it to `null` to remove it.
- Logos go in `public/logos` and fill their square like an app icon.
- In the grid, size content by the tile (`@max-[...]`, `cqw`), not the window. Art inside something that changes size keeps one fixed size and is cropped, or it flickers. Tile backgrounds stay plain.

### Storybook

- Don't edit the files Storybook writes. Its skills mention `/storybook-init`, which isn't installed.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
