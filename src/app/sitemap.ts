import type { MetadataRoute } from "next";
import { allPosts } from "content-collections";
import { FEATURE_FLAGS } from "@/lib/flags";
import { isLocked } from "@/lib/site-env";
import { siteUrl } from "@/lib/site-url";

// Gated routes and posts are listed only when their flag is on, so the sitemap
// never advertises pages that return 404.
export default function sitemap(): MetadataRoute.Sitemap {
  // Before launch there is nothing to list: every path serves the holding page.
  if (isLocked(process.env, FEATURE_FLAGS.launch)) return [];

  const pages = [
    "",
    "/about",
    "/contact",
    ...(FEATURE_FLAGS.work ? ["/work"] : []),
    ...(FEATURE_FLAGS.blog ? ["/writings"] : []),
  ].map((path) => ({ url: `${siteUrl}${path}` }));

  const posts = FEATURE_FLAGS.blog
    ? allPosts.map((post) => ({
        url: `${siteUrl}/writings/${post.slug}`,
        lastModified: post.updatedAt ?? post.publishedAt,
      }))
    : [];

  return [...pages, ...posts];
}
