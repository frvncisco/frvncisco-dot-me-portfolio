# Architecture

How the site is put together: what owns what, where code runs and how it ships. Why the site exists is in [`PRODUCT.md`](./PRODUCT.md), setup and commands are in [`README.md`](./README.md), and the gotchas for each area are in [`AGENTS.md`](./AGENTS.md). Update this file when the structure changes.

Routes compose components. Content lives in two data files and in MDX. Design values come from Nightframe through a generated token file. There is no database, API route or server action.

## Stack

Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS v4, a few shadcn/ui and Radix parts, MDX through content-collections, Storybook and Vitest. Node 24, pnpm, hosted on Vercel.

## System

```text
Nightframe tokens.json ──copy by hand──▶ design/nightframe/ ──pnpm tokens──▶ tokens.css, theme-colors.ts
                                                                                    │
src/data/ (site content) ──┐                                                        ▼
content/*.mdx (posts) ─────┼──▶ next build ──▶ prerendered pages ──▶ Vercel ──▶ browser
Apple song lookup (daily) ─┘                                                        │
                                                        grain art, tiles, themes ◀──┘
```

## Ownership

```text
src/
  app/                 Routes, metadata, root layout, 404, social images, sitemap, robots, global CSS
  components/
    about/             About intro, row cards, and the "Out of office" tiles
    nav/               Nav bar, "Work with me" button, mobile menu
    mdx/               Code blocks and media in posts
    ui/                Primitives with no site content: badge, button, sheet, tabs
    magicui/           Blur fade
    (files)            Page shell and page parts, hero, grain art, theme picker, icons, links
  data/                resume.tsx (site content), out-of-office.ts (the grid on About)
  lib/                 Flags, site URL, metadata, post sorting, page themes, small pure logic
    grain/             Canvas art engine, no React
content/               Posts
design/nightframe/     Copy of the design tokens
scripts/               Token build, raw value check, launch lock probe, Lighthouse summary
public/                Images, logos, fonts, résumé, holding page
```

| Rule                                                            | Why                                     |
| --------------------------------------------------------------- | --------------------------------------- |
| `app/` composes components. Components don't import from `app/` | Routes stay thin                        |
| `components/ui/` imports nothing from `data/`                   | Primitives stay reusable                |
| `lib/grain/` doesn't use React                                  | The art can be tested and painted alone |
| `data/` takes only types from components and `lib/`             | Content stays plain data                |
| Content for Home, nav and About lives in `data/`                | One place to edit copy                  |

ESLint enforces all of these but the last.

## Pages and rendering

| Route              | Built                          | Notes                                        |
| ------------------ | ------------------------------ | -------------------------------------------- |
| `/`                | Prerendered                    | Hero. The browser picks one of five patterns |
| `/about`           | Prerendered, revalidated daily | `AboutIntro` and `OutOfOffice`               |
| `/work`            | Prerendered                    | "Coming soon"                                |
| `/writings`        | On each request                | Paginated. 404 unless `FEATURE_BLOG` is on   |
| `/writings/[slug]` | Prerendered                    | One per MDX file when the flag is on         |

Components are server components by default. The client boundaries are the grain art, the interactive tiles, the theme picker and scope, tabs, the mobile menu, the nav links and button, and copy buttons.

## Core parts

### Page shell

`PageShell` sits in the root layout and frames every page: a sticky nav over a column with side lines. Pages change it through attributes the shell reads with `:has()`, not through props. Home sets `data-full` to run edge to edge. Every other page uses `ContentPage`, which can hide the side lines.

### Design tokens

Nightframe decides every value. Its token file is copied into the repo, and `scripts/tokens.mjs` writes `src/app/tokens.css` and `src/lib/theme-colors.ts`. Never edit those two. `pnpm tokens:check` fails on stale output or a value typed by hand.

Only tokens are generated. Components follow Nightframe's specs by hand, and the static holding page repeats some values by hand.

### Grain art

| File                                    | Owns                                       |
| --------------------------------------- | ------------------------------------------ |
| `lib/grain/art.ts`, `shapes.ts`         | Patterns and cut-out shapes                |
| `lib/grain/ramp.ts`, `colors.ts`        | Color ramps with fixed lightness           |
| `lib/grain/paint.ts`, `paint-shape.ts`  | Canvas painting                            |
| `lib/grain/clock.ts`, `speckle.ts`      | Shared frame budget and grain texture      |
| `components/grain-art.tsx`, `grain.tsx` | React wrappers: backgrounds, boxes, shapes |

The art is decoration: hidden from assistive technology and still under reduced motion. Forced colors hides the page backgrounds.

### About page

The bio and tabs render from `data/resume.tsx`. The grid renders from `data/out-of-office.ts`, one component per tile. Tiles size themselves by container queries. Their order fills every row at three, two and one column.

### Page themes

About has four. The choice is a `data-theme` attribute on `<html>`, kept in `sessionStorage`. A script in the head applies it before first paint, and `ThemeScope` removes it on leaving.

### Posts

`content/<slug>.mdx` is validated and compiled at build time by `content-collections.ts`, with code highlighted then too. `mdx-components.tsx` maps code and media.

## Outside services

| Service                      | Called from   | Used for                                    |
| ---------------------------- | ------------- | ------------------------------------------- |
| `itunes.apple.com`           | Server, daily | Looks up the song preview. Failure hides it |
| `audio-ssl.itunes.apple.com` | Browser       | Streams the preview when asked              |
| Vercel Web Analytics         | Browser       | Page views, only in builds made on Vercel   |
| `images.unsplash.com`        | Browser       | Images in the sample posts                  |

A new host must also be added to the Content Security Policy in `next.config.mjs`.

## Security and privacy

- `next.config.mjs` sends a CSP, HSTS, `nosniff`, a referrer policy and a permissions policy, and forbids framing. Inline scripts are allowed because Next.js needs them without nonces.
- The site has no accounts, forms or secrets. Its variables are two flags and an optional base URL.
- Browser storage holds only the About theme and the last hero pattern, for the visit.
- The repository is public. Keep phone numbers out of `public/resume.pdf`.

## Build and release

| Step        | What happens                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------ |
| Branches    | Feature branch to `dev` (staging) to `main` (production), each by pull request                         |
| Flags       | `FEATURE_BLOG` and `FEATURE_LAUNCH`, read at build time. Changing one needs a redeploy                 |
| Launch lock | Until `FEATURE_LAUNCH` is `true`, Vercel production serves only `coming-soon.html`. Not access control |
| Site URL    | `SITE_URL`, then the preview URL, then localhost in development, then the domain in the data           |

## Verification

| Check                    | Covers                                           | In CI                      |
| ------------------------ | ------------------------------------------------ | -------------------------- |
| Format, lint, types      | All code                                         | `check`                    |
| `tokens:check`           | Stale or hand-typed design values                | `check`                    |
| `pnpm test`              | Pure logic in `lib/` and `scripts/`              | `check`                    |
| Three builds, lock probe | Locked, launched, and all flags on               | `check`                    |
| Story tests              | Components in Chromium, with accessibility rules | `check`                    |
| Coverage                 | A minimum for `src/components`, from the stories | `check`                    |
| Storybook build          | The `.mdx` docs pages                            | `check`                    |
| `pnpm audit`             | Dependency advisories                            | `audit`                    |
| Lighthouse               | `/`, `/about`, `/work`, phone and desktop        | `lighthouse`, not required |

There are no end-to-end tests. `pnpm check` runs everything above except Lighthouse.

## Adding things

| To add         | Touch                                                                                                              |
| -------------- | ------------------------------------------------------------------------------------------------------------------ |
| A page         | A route with `pageMetadata`, `DATA.navbar`, `public/nav/<page>.webp`, `sitemap.ts`, `lighthouserc.cjs`             |
| A post         | One MDX file in `content/`                                                                                         |
| An About tile  | `data/out-of-office.ts`, a component in `about/out-of-office/`, its place in the grid, then check all three widths |
| A design value | Nightframe first, then copy the token file and run `pnpm tokens`                                                   |
| A component    | The component, a story beside it, and a `.mdx` docs page if it has usage rules                                     |

## Not built yet

Play, project content on Work and a footer don't exist. Deferred tasks are in [`BACKLOG.md`](./BACKLOG.md).
