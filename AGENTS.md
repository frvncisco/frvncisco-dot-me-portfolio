# Portfolio site (heyfrancisco.sh)

Instructions for AI coding agents working in this repository. `CLAUDE.md` imports this file, so shared instructions go here and only Claude Code specifics go there.

Personal portfolio and blog. Started from the magicuidesign/portfolio template; none of its content is left except the sample blog posts (see "Placeholder content").

Who the site is for, what it claims and what is ruled out are in `PRODUCT.md`. Read it before writing copy or designing a page.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Read before you change

The rules are in `.claude/rules/`. Claude Code loads them by itself; any other agent should open the file that matches the work.

| Changing                             | Read                             |
| ------------------------------------ | -------------------------------- |
| TypeScript, components, styles       | `.claude/rules/code-style.md`    |
| Posts, MDX, `/writings`              | `.claude/rules/content-blog.md`  |
| Tests, or calling work done          | `.claude/rules/testing.md`       |
| Branches, commits, pull requests     | `.claude/rules/git-workflow.md`  |
| README, comments, these instructions | `.claude/rules/documentation.md` |
| How to plan, ask and report          | `.claude/rules/agents.md`        |

## Design source of truth: Nightframe

The design system is **Nightframe**, made in Claude Design: https://claude.ai/artifact/EG68fzVPsfUoRGoX8RUnGf (private to Francisco). It holds the tokens, the component specs, the page specs and the brand and voice docs. **Nightframe wins** over this code, Penpot and every older handoff. Penpot follows it. If the code and Nightframe disagree, fix the code; if Nightframe is wrong or silent, change Nightframe first.

- `design/nightframe/tokens.json` is a copy of its token file. `pnpm tokens` turns it into `src/app/tokens.css` (colors, type scale with its mobile and tablet sizes, radius, easing, sizes) and `src/lib/theme-colors.ts` (hex values for the social images and the grain art, the page themes, and the durations for JavaScript timers). Never edit those two.
- To change a value: change it in Nightframe, copy its `project/tokens.json` over the copy, run `pnpm tokens`. No CSS by hand. A new type style also needs its name in `cn()` (`src/lib/utils.ts`; a test fails until it has one).
- `pnpm tokens:check` (in `check:code`) fails on stale generated files, colors typed by hand (hex, `rgb()`, `bg-black`, `bg-red-500`), raw Tailwind sizes (`text-sm`, `text-[13px]`), radii Nightframe doesn't have, and holding-page colors that differ. It can't tell that Nightframe itself has changed since the copy. The patterns are in `scripts/raw-values.mjs`, with tests.
- The site keeps shadcn's names for nine colors (`bg` is `background`, `surface-1` is `muted`, `inverse` is `primary` and so on; the map is at the top of `scripts/tokens.mjs`). Every other color keeps its Nightframe name. shadcn's `accent`, `card`, `popover`, `secondary`, `input` and `destructive` don't exist, so swap them for tokens when you add one of its components.

## Commands

- Verification gate before calling work done: `pnpm check` (stop `next dev` first), which runs `format:check`, `lint`, `tokens:check`, `pnpm test` (Node's built-in runner, pure code in `src/lib` and `scripts` only), `build` as locked production, as launched production with the flags off, then with all flags on (`FEATURE_BLOG=true pnpm build`; on goes last because a build keeps the pages an earlier build prerendered in `.next/server/route-cache`, so a flags-off build after a flags-on one would let `pnpm start` serve hidden posts), `tsc --noEmit`, `pnpm test:stories` and `pnpm audit`. CI runs it as two jobs, `pnpm check:code` and `pnpm audit` (`.github/workflows/ci.yml`). `build` type-checks **every** file, including components nothing imports. On a fresh clone, run `build` or `dev` once before `tsc`, because `.content-collections/` is generated. After switching branches, delete `.next/dev/types/validator.ts` (or `.next`) if `build` or `tsc` fails on routes that don't exist: `tsconfig.json` includes Next's generated types, and `next dev` leaves them stale.
- Scripts also run with `bun run <script>` (`pnpm check` chains with `node --run`, so no package manager is assumed), but install with pnpm only: it owns the lockfile and the overrides, and `check` ends in `pnpm audit`. Plain `bun test` is Bun's own runner, not the script.
- Lighthouse: `pnpm lighthouse` builds, then audits `/`, `/about` and `/work` as a phone and a desktop (`lighthouserc.cjs`). It isn't part of `pnpm check`; CI runs it as a third job that isn't required to merge. Keep its server build free of `VERCEL_ENV`, or it audits the holding page.
- Storybook: `pnpm storybook` (port 6006). Agents use Storybook through its skills (`.claude/skills`, section in `AGENTS.md`, `npx storybook tools ...`), not an MCP server; don't add both. The `storybook`, `@storybook/*` packages stay on one exact version. `.storybook/preview.tsx` repeats the font setup from `layout.tsx` (Geist loaded from the package's files, since its own `next/font` calls break under Vite), so change both together. The Storybook skills mention a `/storybook-init` skill that isn't installed; it's only for a checkout without Storybook, and Storybook writes those files, so don't edit them. `.storybook/main.ts` turns on every flag in `FEATURE_FLAGS` by name, so a flag's variable must be `FEATURE_<KEY>` (`src/lib/flags.test.ts` checks).
- Stop `next dev` before `next build` (they share `.next`).
- pnpm comes from corepack, pinned by `packageManager` (`pnpm@10.34.9`) in `package.json`. Without the pin, corepack falls back to pnpm 12, which the corepack in Node 24.2 can't run (`MODULE_NOT_FOUND .../bin/pnpm.cjs`). Put Node 24 on PATH first (`export PATH=~/.nvm/versions/node/v24.2.0/bin:$PATH`; `.nvmrc` is `24`).

## Layout

`ARCHITECTURE.md` maps what owns what, where code runs and how it ships. Update it when the structure changes.

- `src/data/resume.tsx`: the single content config (name, summary, bio, skills, nav, contact, work, education).
- `src/lib/flags.ts`: feature flags. `src/lib/utils.ts`: `cn`, `formatDate`. `src/lib/og.tsx`: `renderOg`, the shared card for the three `opengraph-image` routes; its fonts and avatar are read from `public/` on disk (Node runtime) so they render without a live domain. `src/lib/posts.ts`: `getSortedPosts`. `src/lib/site-url.ts`: `siteUrl`, the base for every absolute URL (`SITE_URL`, then the preview URL, then localhost in dev, then `DATA.url`). Use it instead of `DATA.url` for links. The rules behind it (and `robots.ts`'s production check) are pure functions in `src/lib/site-env.ts`, with tests.
- `content/*.mdx`: blog posts, compiled by `content-collections.ts` (schema + `compileMDX`). `.content-collections/` is generated and gitignored; import via the `content-collections` alias.

## Conventions that are easy to get wrong

- **Feature flags**: `/writings` (the blog; its flag keeps the name `FEATURE_BLOG`) is hidden unless `FEATURE_BLOG` equals `"true"`. `/work` has no flag: it is public once the site launches (until then the launch lock covers it, like every page). Gated pages call `notFound()`; `writings/[slug]` `generateStaticParams` returns `[]` when off. Flags are read at build time, so changing them on a host needs a redeploy. With `FEATURE_BLOG` off, the post `generateMetadata` returns nothing, and `/writings/opengraph-image` and `/writings/[slug]/opengraph-image` call `notFound()` (before calling `renderOg`, whose `try`/`catch` would turn the thrown `notFound()` into a 500), so hidden posts don't leak titles. The root `opengraph-image` isn't gated. See `.env.example`.
- **Launch lock**: `FEATURE_LAUNCH` is not a page flag. While `VERCEL_ENV` is `production` and it isn't `"true"`, `next.config.mjs` rewrites every path to `public/coming-soon.html` (before pages and files, so no HTML or RSC leaves) and adds `X-Robots-Tag: noindex`; `robots.ts` disallows and `sitemap.ts` is empty. `isLocked` in `src/lib/site-env.ts` decides, and only Vercel production can be locked, so previews, local, CI and Storybook need no variable. Production has no `FEATURE_LAUNCH` until launch day. `check:code` builds locked and probes the running server (`scripts/check-lock.mjs`: every path serves the holding page, robots and sitemap say nothing), then probes the launched build, where `/coming-soon.html` redirects home. The holding page repeats the theme colors, type scale, shell and nav sizes, dusk colors, email and social links (from `DATA.contact`) by hand (a static file can't read CSS variables or `DATA`), so change them together with `tokens.css` and `resume.tsx` (the check covers only the colors). It still has the older dotted look; its ripple moves once, rests within 5s and holds a still frame under reduced motion.
- **Fonts**: three, mapped in `@theme inline` in `globals.css`: `--font-heading` Fraunces (self-hosted from `public/fonts/Fraunces-Variable.woff2` so the build needs no network; `h1`/`h2` get it from the base rule; optical size is pinned at 72, the large-size cut, via `--font-heading--font-variation-settings`; `font-name`, for the wordmark, leaves it automatic), `--font-sans` Geist Sans (body, `h3` and below), `--font-mono` Geist Mono, both Geist from the `geist` package. OG cards read `public/fonts/Geist-Regular.ttf` and `Fraunces-Regular.ttf` (a static opsz 72 instance, since satori reads neither woff2 nor variable axes).
- **Type scale**: Nightframe's type styles, as `--text-*` tokens (`text-display`, `text-body`, ...) that switch to larger values at `md` on their own (`text-statement` again at `lg`). A token sets size, line height, tracking and weight, never family, so add `font-heading` / `font-mono` where the scale says so. `/styleguide` (noindex, permanent) shows every color and style.
- **Page shell**: `PageShell` (`page-shell.tsx`, in `layout.tsx`) frames every page: a sticky `<header>` holding a floating frosted bar (the `nav-bar` utility) over a 1200px column with side lines from `md`. The bar's lower edge is 64px from the top (72px from `md`), `--nav-height-now`; `--nav-offset` adds the gap below it (76px, 88px). Use those instead of typing the numbers. Nothing lies behind the bar and the button: no strip, fade or dimmed art. The page scrolls past them as it is. Home carries `data-full`, which the shell reads with `:has()` to drop the column and lines and start the hero at the top of the window, behind the bar. A `fill` page header (Work) runs its art up behind the bar too; other pages start below it. Don't put a `filter`, `opacity` or `BlurFade` on the bar or around it: that stops its `backdrop-filter` from seeing the page. The `page-inset` utility lines text up with the column's text on elements as wide as the window (the hero). Every other page is a `<ContentPage>`, which holds the `<main>`; `lines={false}` (About) hides the side lines, and the content stays put.
- **Page parts**: `<PageHeader>` opens a page and draws no rule of its own. Page titles (here and in the hero) have no entrance fade: text that starts invisible doesn't count as the largest paint, and Lighthouse drops to the 80s. `texture` puts grain art behind it, as wide as the window; `art` picks `horizon` (the default) or `sheen`; `fill` makes it a screen tall with a very large title (Work's "Coming soon"). Writings uses `<Container>` for plain padding. Each component has stories.
- **Buttons**: one `primary` per view, besides the one in the nav; `secondary` is the default. `asChild` with an `<a>` or `<Link>` for navigation, `arrow` for the trailing arrow. No link points at `#`: leave out what has no destination yet.
- **High contrast mode** drops backgrounds and shadows, so anything drawn with them (button outlines, cell lines, the current-page bar) has a `forced-colors:` rule. Keep it when you change one.
- **Contact**: there is no Contact page. The nav's button goes to the top of `/about`, where the row of links under the bio has the email address. Every link that leaves the site is an `OutLink` (`components/out-link.tsx`), which opens a new tab; email addresses open the mail app.
- **About page**: `AboutIntro` (`components/about/`) holds the title, the bio, the links (`#contact`) and, on the right, Experience, Education, Skills and Tools in tabs (`ui/tabs.tsx`, shadcn's Tabs on Radix) as `RowCard`s; `OutOfOffice` follows. It has no `PageHeader`. Each card starts with a 48px rounded square. It holds the `logo` of the entry in `resume.tsx`, or a grain shape until it has one: Nightframe's `Shape` in the page's theme. In a card the company, school or tool comes first, then " / job title" (on its own line, without the slash, below `md`), all in one small size, with years only at the right. The name links to the `url` of the entry: the company's or school's site, or the certificate, in a new tab. The card on grain art on top of Experience is `nextJob` in `resume.tsx`, shown while Francisco is looking for work; set it to `null` to remove it. Logos are in `public/logos`; each fills its square like an app icon, the mark on its brand color. The page doesn't move when they change. A longer tab moves (`ui/use-reel.ts`): it drifts and loops, stops under the pointer, where it can be scrolled or dragged (its links still work), stops on keyboard focus, stops at a touch until the tab changes, and has no scrollbar, only fades. Below `lg` that starts after four rows. With reduced motion it only scrolls. The Resume link serves `public/resume.pdf`; this repo is public, so the file must not show a phone number.
- **"Out of office" grid** (`components/about/out-of-office/`): Nightframe's `TileGrid`, nine `Tile`s on About. All words, links and artwork are in `src/data/out-of-office.ts`. The order of the tiles fills every row at three, two and one column, so check all three when one comes, goes or changes size (with two columns the clock is two rows tall for that reason). A tile is a size container: size its content with `@max-[...]` and `cqw`, not the window's breakpoints. Tile backgrounds stay plain, and color comes only from the art. Art inside something that changes size keeps one fixed size and is cropped, or it flickers. The song's 30-second preview is looked up from Apple once a day (`lib/song-preview.ts`) and streamed, never stored, without Apple's badge and credit line, by Francisco's choice; its host is in `media-src` in `next.config.mjs`. The film strip runs only under the mouse or at a press. It and the skies in the plane window take the page theme's colors. The stamp sheet starts with up to six random stamps, placed in the browser by `lib/scatter.ts`; Shuffle places new ones and Reset takes the visitor's own away. There are three stamp sizes, and a drag with the mouse paints a trail; a finger that moves scrolls the page. The game on the Steam Deck has its rules in `lib/jump-game.ts`.
- **Grain art**: `<GrainArt>` draws Nightframe's patterns on a canvas. Home's `<HeroArt>` picks one of `eclipse`, `current`, `bloom`, `shelves` and `steps` at random on each load, never the last one again; it plays once for 15 seconds, then rests. Page headers use `horizon` or `sheen`, still. `<Grain>` fills a small box with a pattern, and `<Shape>` draws a cut-out shape (`grain.tsx`); both can play on hover, while the pointer is on the link, button or `data-tile` around them, and take color names, of which `tint` and `tint-2` follow the page's theme. `src/lib/grain/` has the color ramps, the grain tile, the pictures, the shapes and the painters; port another pattern into `art.ts` when a page needs it. The art dims behind the sibling marked `data-quiet` (in a small box, `<Grain quiet="spot">` dims only around a few words), which is what keeps text contrast above 4.5:1, muted text included, so put all text inside it. The ramp fixes lightness, so contrast holds for any two colors. The painter shares 8ms per refresh across the page, drops detail on slow devices, then holds a still. Reduced motion shows a still; forced colors hides the art. Home's art has no pause button, by Francisco's choice.
- **Navbar** (`src/components/nav/`): the logo (`logo.tsx`, the hero's rings, a first version) is the Home link; no social links in it. `NavRow` puts the bar at the left edge of the column and "Work with me" (`DATA.cta`, `CtaButton`), the button of every page, at the right, light everywhere but on About, where it is dark because email is the one to press; the mobile menu (`ui/sheet.tsx`, shadcn's Sheet cut down) is a panel under the same row, over the dimmed page, with a grain tile per page and the social links and email. Links come from `DATA.navbar`: Work and About, with Play to come. The tiles are stills of Nightframe's `Nav` menu, `public/nav/<page>.webp` (`play.webp` is already there). Writings is left out on purpose. The overlay in `sheet.tsx` also holds Radix's scroll lock. The sticky header needs the `scroll-mt-(--nav-offset)` on `#content` and its descendants, or it covers focused content; `scroll-pt` on `<html>` instead scrolls the page when a header link is focused.
- **Tailwind v4** is configured in CSS (`@import "tailwindcss"`, `@theme inline` in `globals.css`). There is no `tailwind.config.ts`; `tailwind.config` in `components.json` is empty on purpose.
- **Theme**: dark only. There is no toggle, `.dark` class or `dark:` variant. Colors come only from the tokens. About has four page themes (`data-theme` on `<html>`: none for Lavender, `rose`, `amber`, `indigo`), chosen with `<ThemePicker>`, kept in `sessionStorage` for the visit, and faded with a view transition. `<ThemeScope>` puts the theme on a page and takes it off when the page is left; the script in `layout.tsx` (`lib/theme-script.ts`) sets it before the first paint, on `/about` only. A color that should change with the theme is `tint`.
- **Pins**: `eslint` stays on 9.x (eslint-plugin-react crashes on 10) and `typescript` on 6.0.x (typescript-eslint needs <6.1). Don't bump without checking. Dependabot ignores those majors (`.github/dependabot.yml`). `pnpm.overrides` forces patched versions of four transitive deps for security advisories. Each override is keyed on the vulnerable range (`pkg@<fixed`), not on a parent (see README "Tooling notes"); drop one once nothing resolves into its range. `@types/node` stays on ^24 to match `engines` and `.nvmrc`.
- **Analytics**: `<Analytics />` (`@vercel/analytics`) is in `layout.tsx`, rendered only when `VERCEL` is `1`, so local and CI builds don't request a script that isn't there. The holding page has no analytics.
- `next.config.mjs` sends `X-Frame-Options: DENY`, so the site can't be loaded in an iframe.
- `next dev` regenerates the Next.js block in `AGENTS.md`; leave it committed so the tree stays clean.

## Placeholder content (not yet real)

- `/work` says "Coming soon".
- `/about`, in `src/data/out-of-office.ts`: the five photos (art stands in until there is a `src` and `alt`), the three places in [brackets], and the Steam and PlayStation links, which lead to the front pages.
- The blog's sample posts by "John Doe" (behind `FEATURE_BLOG`).

## Workflow

Tasks put off on purpose are in `BACKLOG.md`. Check its group before working in an area, and delete an entry when it's done.

Plan first for anything beyond a small fix. Branch flow is feature branch to `dev` (staging) to `main`, each by pull request. Never push directly to `dev` or `main`. Merge with a merge commit, not squash or rebase. Always pass `-R frvncisco/frvncisco-dot-me-portfolio` to `gh` (extra remotes confuse its default repo).

## Security

- The repository is public. Never commit secrets, `.env*` files (except `.env.example`) or a phone number, including inside `public/resume.pdf`.
- A new outside host needs an entry in the Content Security Policy in `next.config.mjs`.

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
