@AGENTS.md

# Portfolio site (heyfrancisco.me)

Personal portfolio and blog. Started from the magicuidesign/portfolio template; much of the content is still template placeholder (see "Placeholder content").

Detailed, topic-specific guidance lives in `.claude/rules/`. Read those before changing the matching area.

## Commands

- Verification gate before calling work done: `format:check`, `tsc --noEmit`, `lint`, `pnpm test` (Node's built-in runner, pure lib code only), `pnpm audit`, then `build` with all flags on (`FEATURE_BLOG=true FEATURE_WORK=true pnpm build`). `build` type-checks **every** file, including components nothing imports. On a fresh clone, run `build` or `dev` once before `tsc`, because `.content-collections/` is generated.
- Stop `next dev` before `next build` (they share `.next`).
- pnpm comes from corepack, pinned by `packageManager` (`pnpm@10.34.9`) in `package.json`. Without the pin, corepack falls back to pnpm 12, which the corepack in Node 24.2 can't run (`MODULE_NOT_FOUND .../bin/pnpm.cjs`). Put Node 24 on PATH first (`export PATH=~/.nvm/versions/node/v24.2.0/bin:$PATH`; `.nvmrc` is `24`). `.claude/launch.json` starts the dev server via `./node_modules/.bin/next dev`.

## Layout

- `src/data/resume.tsx`: the single content config (name, summary, skills, nav, social, work, education, projects).
- `src/lib/flags.ts`: feature flags. `src/lib/utils.ts`: `cn`, `formatDate`. `src/lib/og.tsx`: `renderOg`, the shared card for the three `opengraph-image` routes; its fonts and avatar are read from `public/` on disk (Node runtime) so they render without a live domain. `src/lib/posts.ts`: `getSortedPosts`. `src/lib/site-url.ts`: `siteUrl`, the base for every absolute URL (`SITE_URL`, then the preview URL, then localhost in dev, then `DATA.url`). Use it instead of `DATA.url` for links.
- `content/*.mdx`: blog posts, compiled by `content-collections.ts` (schema + `compileMDX`). `.content-collections/` is generated and gitignored; import via the `content-collections` alias.

## Conventions that are easy to get wrong

- **Feature flags**: `/writings` (the blog; its flag keeps the name `FEATURE_BLOG`) and `/work` are hidden unless `FEATURE_BLOG` / `FEATURE_WORK` equals `"true"`. Gated pages call `notFound()`; each `DATA.navbar` entry names its flag in a `flag` field, and the navbar (`nav/site-nav.tsx`) hides it; `writings/[slug]` `generateStaticParams` returns `[]` when off. Flags are read at build time, so changing them on a host needs a redeploy. With `FEATURE_BLOG` off, the post `generateMetadata` returns nothing, and `/writings/opengraph-image` and `/writings/[slug]/opengraph-image` call `notFound()` (before calling `renderOg`, whose `try`/`catch` would turn the thrown `notFound()` into a 500), so hidden posts don't leak titles. The root `opengraph-image` isn't gated. See `.env.example`.
- **Fonts**: three, mapped in `@theme inline` in `globals.css`: `--font-heading` Fraunces (self-hosted from `public/fonts/Fraunces-Variable.woff2` so the build needs no network; `h1`/`h2` get it from the base rule; optical size is pinned at 14 to match Penpot, via `--font-heading--font-variation-settings`, so don't switch it back to automatic), `--font-sans` Geist Sans (body, `h3` and below), `--font-mono` Geist Mono, both Geist from the `geist` package. OG cards read `public/fonts/Geist-Regular.ttf` and `Fraunces-Regular.ttf` (a static opsz 72 instance, since satori reads neither woff2 nor variable axes).
- **Type scale**: Penpot's Typography board, as `--text-*` tokens (`text-display`, `text-body`, ...) that switch to desktop values at `md` on their own. A token sets size, line height, tracking and weight, never family, so add `font-heading` / `font-mono` where the scale says so. A new size must also be registered in `cn()` (`src/lib/utils.ts`), or tailwind-merge treats it as a color. `/styleguide` (noindex, permanent) shows every color and style.
- **Page shell**: `PageShell` (`page-shell.tsx`, in `layout.tsx`) frames every page: a column up to 1500px (`max-w-375`), 32px side margins and side borders from `md`, a sticky `<header>` with the navbar (56px, 72px from `md`), and full-viewport 1px rules under it (all widths) and at the top and bottom (from `md`; overlays, so they add no height). About, Work, Writings and Contact open with `<PageHeader title>` (the `h1` and its rule), outside the padding. Inside the shell, pages use `<Container>` for Penpot's cell padding (20px sides and 32px top/bottom, 32px and 48px from `md`); it adds no max width, so content starts at the column's left edge. Limit line length with `--measure-prose` / `--measure-sub`.
- **Rebuild in progress**: `/` has only the hero (its button has no action on purpose until contact behavior is decided), the footer is gone and `/contact` is only a heading. The design lives in Penpot (read-only).
- **Dither**: `magicui/dither.tsx` is vendored from Magic UI; keep it as shipped apart from Prettier and one eslint disable. The hero's shader and settings (`RIPPLE`, `DOTS`) are in `hero-dither.tsx`; try values at `/dither-lab`, which every production build 404s, and paste what it copies. `HeroShade` behind the words is what keeps contrast: even the brightest dusk color under it gives 6.5:1 dark and 9:1 light for the headline, and 3:1 or more for the focus ring. Lower its 62% and recheck. Motion stops after 5s (WCAG 2.2.2) and then only follows the cursor; reduced motion holds a still frame, cursor included.
- **Navbar** (`src/components/nav/`): the logo is the Home link on desktop; the mobile menu (`ui/sheet.tsx`, shadcn's Sheet cut down) lists Home too. Links come from `DATA.navbar`. Cells share `navCell`; focus is a 2px outline 3px inside, clear of the 3px current-page bar. The overlay in `sheet.tsx` looks unused but holds Radix's scroll lock. The sticky header needs the `scroll-mt-*` on `#content` and its descendants, or it covers focused content; `scroll-pt` on `<html>` instead scrolls the page when a header link is focused.
- **Tailwind v4** is configured in CSS (`@import "tailwindcss"`, `@theme inline` in `globals.css`). There is no `tailwind.config.ts`; `components.json` still names one, which is stale.
- **Theme**: dark by default, ignoring the OS setting (`defaultTheme="dark"`, `enableSystem={false}`). Colors are the Penpot tokens in `globals.css` plus three `--dusk-*` colors for the hero dither (not in Penpot); every other shadcn variable points at the tokens, so add no other colors. The toggle (`nav/theme-toggle.tsx`) cross-fades with the View Transitions API: it sets the class on `<html>` itself inside the transition, so don't leave that to `setTheme`. Browsers ignore the pointer during the fade, so the toggle holds its hover look (`data-held`) until the mouse moves.
- **Pins**: `eslint` stays on 9.x (eslint-plugin-react crashes on 10) and `typescript` on 6.0.x (typescript-eslint needs <6.1). Don't bump without checking. `pnpm.overrides` forces patched versions of four transitive deps for security advisories. Each override is keyed on the vulnerable range (`pkg@<fixed`), not on a parent (see README "Tooling notes"); drop one once nothing resolves into its range. `@types/node` stays on ^24 to match `engines` and `.nvmrc`.
- `next.config.mjs` sends `X-Frame-Options: DENY`, so the site can't be loaded in an iframe.
- `next dev` regenerates the Next.js block in `AGENTS.md`/`CLAUDE.md`; leave them committed so the tree stays clean.

## Placeholder content (not yet real)

Lorem ipsum summary/description/work text, Dillion Verma's projects (with his links; the project videos were removed), and sample blog posts by "John Doe". Logos for work/education are expected at `public/niche.png`, `blackhawk.png`, `coursera.png`, `unh.png` and aren't added yet (a gray circle shows).

## Workflow

Plan first for anything beyond a small fix. Branch flow is feature branch to `dev` (staging) to `main`. See `.claude/rules/git-workflow.md`. Skills: `/commit` (conventional commits) and `/pr-review`. Review diffs with the `code-reviewer` agent. Always pass `-R frvncisco/frvncisco-dot-me-portfolio` to `gh` (extra remotes confuse its default repo).
