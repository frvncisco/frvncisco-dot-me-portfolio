import { normalizeSiteUrl } from "./normalize-site-url.ts";

// Env is passed in, not read here, so the branches below can be tested. The `.ts` extension is
// needed because Node's test runner (`pnpm test`) can't resolve extensionless imports.
type Env = Record<string, string | undefined>;

// Base for every absolute URL the site emits (metadataBase, og:url, sitemap, robots, JSON-LD).
// `fallback` is the canonical domain (DATA.url), but it doesn't resolve until the domain is
// connected (issue #23), so link previews pointing at it fail. Until then:
// - SITE_URL wins when set (production sets it to its vercel.app alias).
// - Vercel previews use their own branch or deployment URL.
// - `next dev` uses localhost.
export function resolveSiteUrl(env: Env, fallback: string): string {
  if (env.SITE_URL?.trim()) return normalizeSiteUrl(env.SITE_URL);

  // `||`, not `??`: an empty VERCEL_BRANCH_URL must fall through to VERCEL_URL.
  const previewHost = env.VERCEL_BRANCH_URL || env.VERCEL_URL;
  if (env.VERCEL_ENV === "preview" && previewHost) return `https://${previewHost}`;

  if (env.NODE_ENV === "development") return "http://localhost:3000";

  return fallback;
}

// The launch lock: Vercel's production environment serves only the holding page until
// FEATURE_LAUNCH is "true". Previews, local dev, CI and other hosts are never locked, so a
// forgotten variable can't hide staging, while a Production deploy without it stays locked.
export function isLocked(env: Env, launched: boolean): boolean {
  return env.VERCEL_ENV === "production" && !launched;
}

// Only production is crawlable. VERCEL_ENV tells production from preview on Vercel; on any other
// host it is unset, so a production build counts as production.
export function isProduction(env: Env): boolean {
  return env.VERCEL_ENV ? env.VERCEL_ENV === "production" : env.NODE_ENV === "production";
}
