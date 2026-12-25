---
paths:
  - "content/**/*.mdx"
  - "content-collections.ts"
  - "src/app/writings/**"
  - "src/mdx-components.tsx"
  - "src/components/mdx/**"
---

# Blog content

- Posts are `content/<slug>.mdx`; the file name (without `.mdx`) is the URL slug at `/writings/<slug>`. The schema is in `content-collections.ts` (zod) and the build fails on a post that doesn't match it. The schema adds a `slug` field (the file name); use `post.slug` and `getSortedPosts()` from `src/lib/posts.ts`, not `_meta.path` or a local sort.
- **`image`** may be an absolute URL (the sample posts use Unsplash) or a site-relative path (e.g. `/blog/my-post.png`, file in `public/`). `absoluteUrl()` in `src/lib/utils.ts` leaves absolute URLs alone and prefixes `siteUrl` (`src/lib/site-url.ts`) onto relative ones for OG, Twitter and JSON-LD metadata; use it instead of string-concatenating.
- Images shown in a post (`<MediaContainer>`, or markdown images) load only from this site or from a host in the CSP's `img-src` (`next.config.mjs`, today only Unsplash); anything else is blocked in the browser. Frontmatter `image` is only read for metadata, so any host works there.
- Code fences take a language and an optional `title="file.ts"`; highlighting runs at build time in `content-collections.ts` (`@shikijs/rehype`, `github-dark`), so a changed fence only shows after the content rebuilds. `components/mdx/code-block.tsx` adds the title bar and copy button. An unknown language falls back to plain text.
- The blog is behind `FEATURE_BLOG`. New blog routes must call `notFound()` when the flag is off, like the existing ones, and generated static params must return `[]` when off.
- The seven sample posts (author "John Doe") are placeholders; replace rather than extend them.
- Voice: first person, concrete, short paragraphs; lead with the takeaway. Check spelling and that internal links resolve.
