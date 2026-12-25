# heyfrancisco.sh

Personal portfolio and blog for Francisco Santana.

Built with [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript, [Tailwind CSS](https://tailwindcss.com) v4, [shadcn/ui](https://ui.shadcn.com/) and [Magic UI](https://magicui.design/), with an MDX blog powered by [content-collections](https://www.content-collections.dev/). Components are browsed in [Storybook](https://storybook.js.org) and tested with [Vitest](https://vitest.dev) and [Playwright](https://playwright.dev). Based on the MIT-licensed [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) template.

## Pages

| Route                           | Contents                                    | Gated by       |
| ------------------------------- | ------------------------------------------- | -------------- |
| `/`                             | Hero                                        | always on      |
| `/styleguide`                   | Colors and type scale (not indexed)         | always on      |
| `/about`                        | About, experience, education, skills, tools | always on      |
| `/work`                         | "Coming soon" for now                       |                |
| `/writings`, `/writings/[slug]` | MDX writings (the blog)                     | `FEATURE_BLOG` |

## Getting started

Requires Node 24 (see `.nvmrc`) and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

| Command                     | What it does                                                      |
| --------------------------- | ----------------------------------------------------------------- |
| `pnpm dev`                  | Start the dev server                                              |
| `pnpm build`                | Production build (type-checks the whole project)                  |
| `pnpm start`                | Serve the production build                                        |
| `pnpm lint`                 | Run ESLint (`pnpm lint:fix` to autofix)                           |
| `pnpm format`               | Format the repo with Prettier (`pnpm format:check` to check only) |
| `pnpm typecheck`            | Type-check only                                                   |
| `pnpm tokens`               | Rebuild the CSS from the design tokens (`pnpm tokens:check` too)  |
| `pnpm check`                | The whole gate in one command (`check:code` plus `pnpm audit`)    |
| `pnpm test`                 | Unit tests (Node's built-in runner, pure library code)            |
| `pnpm lighthouse`           | Build, then audit with Lighthouse as a phone and as a desktop     |
| `pnpm lighthouse:mobile`    | Audit the existing build as a phone (`lighthouse:desktop` too)    |
| `pnpm storybook`            | Browse components at <http://localhost:6006>                      |
| `pnpm build-storybook`      | Static Storybook in `storybook-static/`                           |
| `pnpm test:stories`         | Run stories as tests (Vitest, in Chromium)                        |
| `pnpm test:stories:watch`   | Same, re-running on change                                        |
| `pnpm test:stories:changed` | Only the stories your changes affect                              |

Before the first `pnpm test:stories`, download the browser with `pnpm exec playwright install chromium`.

The scripts set environment variables the POSIX way (`FEATURE_BLOG=true next build`), so they need macOS, Linux, or WSL on Windows. Every script also runs with Bun (`bun run check`). Install with pnpm, though: it owns the lockfile and the dependency overrides, and `check` ends with `pnpm audit`. Use `bun run test`: plain `bun test` is Bun's own test runner, not the script.

[CI](./.github/workflows/ci.yml) runs the same checks on pull requests and on pushes to `dev` and `main`: `pnpm check:code` in one job and `pnpm audit` in another, so a new advisory fails only the audit job. `check:code` builds three times: as locked production (and probes the running server to prove every path serves the holding page), as launched production with the flag off (and probes it too), and with every flag on, because a deploy can run any of them. A third job runs [Lighthouse](#lighthouse) and isn't required to merge. Its actions are pinned to commit SHAs; [Dependabot](./.github/dependabot.yml) keeps them and the npm packages current.

## Lighthouse

`pnpm lighthouse` builds the site and runs [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) on `/`, `/about` and `/work`, three times each as a phone and as a desktop. It needs Chrome installed (or `CHROME_PATH` set to a Chromium, such as the one Playwright downloads). Accessibility below 100, or best practices or SEO below 90, fails the run; performance below 100 only warns. Settings are in [`lighthouserc.cjs`](./lighthouserc.cjs).

Reports land in `lighthouse-reports/` (open the `.html` files), which `pnpm lighthouse` empties first; CI attaches them to the run and writes the scores and findings on the run's summary page. They are not uploaded to Lighthouse CI's public storage. It isn't part of `pnpm check`.

## Analytics

Page views are counted by [Vercel Web Analytics](https://vercel.com/docs/analytics), turned on in the Vercel project. The component is in [`src/app/layout.tsx`](./src/app/layout.tsx) and renders only in builds made on Vercel. The [holding page](#launch-lock) is a static file without it, so a locked site records nothing.

## Feature flags

`/writings` is hidden by default: it returns a 404. Set its variable to `true` to turn it on (see [`.env.example`](./.env.example)):

```bash
FEATURE_BLOG=true
```

Flags are read at build time, so on a host like Vercel, change the environment variable and redeploy. Locally, restart the dev server. The flags live in [`src/lib/flags.ts`](./src/lib/flags.ts).

### Launch lock

Until launch, Vercel's production environment serves only a "coming soon" page ([`public/coming-soon.html`](./public/coming-soon.html)) on every path, on the custom domain and the `*.vercel.app` alias alike. It applies only when `VERCEL_ENV` is `production` and `FEATURE_LAUNCH` isn't `true`, so previews, local dev, CI and other hosts are never locked. While locked, `robots.txt` disallows everything, the sitemap is empty and every response carries `X-Robots-Tag: noindex, nofollow`. The rewrite runs before any page is looked up, so no page HTML leaves the server.

This is a "not launched yet" gate, not access control: the built JavaScript is still on the host. Vercel Authentication or Password Protection would be needed for that.

Once launched, `/coming-soon.html` redirects to `/` on production. To launch: set `FEATURE_LAUNCH=true` for Production in Vercel, remove `SITE_URL` once the domain is connected, and redeploy. To lock again, remove the variable and redeploy.

## Site URL

Absolute URLs (`metadataBase`, `og:url`, the sitemap, `robots.txt`, JSON-LD) come from [`src/lib/site-url.ts`](./src/lib/site-url.ts):

1. `SITE_URL`, if it's set.
2. On Vercel previews, the preview's own URL.
3. With `next dev`, `localhost`.
4. Otherwise, `DATA.url`.

Until the domain in `DATA.url` is connected, set `SITE_URL` on Vercel Production to the project's `*.vercel.app` alias so that link previews work. Once the domain is live, remove the variable. Like the flags, it's read at build time.

On Vercel, `robots.txt` allows crawling only when `VERCEL_ENV` is `production`, so previews get `Disallow: /`. Where `VERCEL_ENV` is unset, any production build allows crawling, including one built locally or on another host; `next dev` disallows it.

## Changing the design

Colors, type, radius and sizes come from Nightframe, the design system. Change the value there, copy its `project/tokens.json` to [`design/nightframe/tokens.json`](./design/nightframe/tokens.json) and run `pnpm tokens`. `src/app/tokens.css` and `src/lib/theme-colors.ts` are generated, so don't edit them.

## Editing content

- **Site content** (name, hero copy, summary, skills, work, education, social links, nav items) is configured in [`src/data/resume.tsx`](./src/data/resume.tsx).
- **Logos and images** go in `public/`.
- **Blog posts** are MDX files in [`content/`](./content). The file name is the URL slug. Frontmatter: `title`, `publishedAt`, `summary` (required) and `updatedAt`, `author`, `image` (optional; `image` is a site-relative path). Dates are `YYYY-MM-DD`; a malformed date fails the build. Start headings at `##`, because the page renders the title.

## Project structure

```
src/
  app/            routes, layout, global CSS, 404, OG images
  components/
    about/        About page intro, row cards and the "Out of office" grid
    nav/          navbar and mobile menu
    ui/           shadcn/ui components
    magicui/      Magic UI components (blur fade)
    mdx/          MDX code blocks and media
  data/           resume.tsx (single content config), out-of-office.ts (the grid on About)
  lib/            feature flags, site URL, post sorting, OG card renderer, page themes, song preview, grain art, helpers
content/          blog posts (MDX)
design/nightframe/ copy of the design tokens; `pnpm tokens` builds the CSS from it
.storybook/       Storybook config; stories sit next to their components
public/           static assets and OG fonts
```

## Tooling notes

- The repo's own rules (import boundaries, outside links, `siteUrl`) are in `eslint.config.mjs`, and `pnpm lint` fails on warnings too. In Claude Code, a hook (`.claude/settings.json`) also formats and lints each file Claude edits.
- ESLint is pinned to 9.x and TypeScript to 6.0.x until `eslint-plugin-react` and `typescript-eslint` support the newer majors (checked 2026-12-22: `eslint-plugin-react` 7.37.5 still stops at ESLint 9, and `typescript-eslint` 8.77 and `eslint-config-next` still need TypeScript below 6.1). Dependabot skips those majors; its weekly PRs group `next` with `eslint-config-next` and `storybook` with `@storybook/*`, which must move together.
- `pnpm.overrides` in `package.json` fixes security advisories in four transitive dependencies. Each override is keyed on the vulnerable version range, so it applies to any parent that pulls in an affected version:
  - `postcss-selector-parser` <6.1.5, today through `@tailwindcss/typography`
  - `minimatch` 7 to 11.0.0, today through `typescript-estree`
  - `toml` <5.0.1, today through `remark-mdx-frontmatter`
  - `uuid` <11.1.1, today through `mdx-bundler`

  Remove an override once no parent needs it. `pnpm audit` is part of the verification gate.

- The project targets Node 24: `.nvmrc`, `engines` (`24.x`, which also sets the Vercel runtime) and `@types/node` (^24). Moving to Node 26 means changing all three together.
- `packageManager` pins pnpm 10.34.9, so corepack uses the version that wrote the lockfile.
- Fonts: Fraunces (headings), Geist Sans (body), Geist Mono (code). Geist fonts come from the `geist` package; Fraunces is self-hosted as a variable font in `public/fonts`.
- Storybook 11 (`@storybook/nextjs-vite`) and its Vite are only for components and story tests; the site itself still builds with Next. The `storybook` and `@storybook/*` packages are pinned to the same exact version, so bump them together. Its preview loads the Geist files straight from the `geist` package, because the package's own `next/font` calls break under Vite.
- AI agents use Storybook through its agent skills (`.claude/skills`, `skills-lock.json` and the Storybook section of `AGENTS.md`), which call `npx storybook tools` to look up components and run story tests. There is no MCP server; Storybook's docs advise one or the other. `npx storybook upgrade` refreshes these files.
- Code blocks are highlighted at build time by `@shikijs/rehype` (a dev dependency that pins its own `shiki`), so the browser loads no highlighter and the CSP has no WebAssembly allowance.
- The CSP's `img-src` allows `'self'`, `data:`, `blob:` and `https://images.unsplash.com` (the sample posts), plus `https://vercel.live` and `https://vercel.com` on previews and in `next dev`, where the Vercel toolbar loads its own images. Add a host in `next.config.mjs` before embedding images from it, or the browser blocks them.
- The CSP allows the Vercel toolbar hosts (`vercel.live`) only in `next dev` and on Vercel previews (`VERCEL_ENV` is `preview`). Production and self-hosted builds don't.
- Commits that only reformat are listed in `.git-blame-ignore-revs`. GitHub's blame view skips them automatically. For local `git blame`, run `git config blame.ignoreRevsFile .git-blame-ignore-revs` once.
- Project guidance for AI coding agents lives in [`AGENTS.md`](./AGENTS.md) (which [`CLAUDE.md`](./CLAUDE.md) imports) and [`.claude/`](./.claude).

## License

MIT, see [LICENSE](./LICENSE). Original template copyright Dillion Verma.
