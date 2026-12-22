import type { MetadataRoute } from "next";
import { FEATURE_FLAGS } from "@/lib/flags";
import { isLocked, isProduction } from "@/lib/site-env";
import { siteUrl } from "@/lib/site-url";

// Previews (which run with every feature flag on) and local `next dev` disallow everything, so
// staging pages never get indexed. See isProduction for how production is told apart. A locked
// production (before launch) disallows everything too.
export default function robots(): MetadataRoute.Robots {
  if (!isProduction(process.env) || isLocked(process.env, FEATURE_FLAGS.launch)) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
