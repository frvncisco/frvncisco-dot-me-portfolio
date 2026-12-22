import { DATA } from "@/data/resume";
import { resolveSiteUrl } from "./site-env";

// Only server code (metadata, sitemap, robots) imports this, so SITE_URL has no
// NEXT_PUBLIC_ prefix and is never inlined into client bundles. The rules are in site-env.ts.
export const siteUrl = resolveSiteUrl(process.env, DATA.url).replace(/\/$/, "");
