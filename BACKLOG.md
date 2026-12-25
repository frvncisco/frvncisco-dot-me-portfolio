# Backlog

Tasks put off on purpose, grouped by the work they belong to. Decide the details when you pick one up, and delete it when it's done.

## Launch

Sort these out before setting `FEATURE_LAUNCH` to `true`. The steps for launch day are in `README.md`, under "Launch lock".

- [ ] **Placeholder photos and places on About.** Five photos say "[Place, year]" and three trips say "[Place 1]" to "[Place 3]" (`src/data/out-of-office.ts`). Fill them in or remove them. If a whole tile goes, check that the grid still fills its rows.
- [ ] **Steam and PlayStation links.** They open those sites' front pages (same file). Add the profile addresses or remove the links.

## Blog

The blog is hidden until `FEATURE_BLOG` is `true`, so none of this blocks the launch.

### Before turning it on

- [ ] **Replace the sample posts.** All seven in `content/` are placeholders by "John Doe".
- [ ] **Drop Unsplash from the CSP** once no post embeds an image from it (`img-src` in `next.config.mjs`, and its note in `README.md`).
- [ ] **Decide whether Writings goes in the nav.** It's left out on purpose today. A nav link also needs a menu picture, `public/nav/writings.webp`.

### Content and data

- [ ] **Post author.** Posts can set `author`, but nothing reads it: the data for search engines always names Francisco (`src/app/writings/[slug]/page.tsx`). Remove the field, or use it if guest posts are likely.
- [ ] **Site name on shared posts.** A post's `openGraph` replaces the layout's, so its share card has no `siteName` or `locale`. Other pages get them from `src/lib/page-metadata.ts`.

### Look and components

- [ ] **Table rows look clickable.** They show a hand cursor, but clicking does nothing (`.prose tr` in `src/app/globals.css`).
- [ ] **Two icon sets.** Only the blog uses `lucide-react`, for four icons. Move those to `src/components/icons.tsx` and remove the package.
- [ ] **No stories for the blog pages**, so nothing automatic checks their button sizes or accessibility.
