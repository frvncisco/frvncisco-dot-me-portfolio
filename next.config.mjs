import { withContentCollections } from "@content-collections/next";
import { FEATURE_FLAGS } from "./src/lib/flags.ts";
import { isLocked, isProduction } from "./src/lib/site-env.ts";

// The launch lock. Everything below is decided at build time, like the other flags, so flipping
// FEATURE_LAUNCH on Vercel needs a redeploy.
const locked = isLocked(process.env, FEATURE_FLAGS.launch);

const isDev = process.env.NODE_ENV === "development";
const toolbar = isDev || process.env.VERCEL_ENV === "preview";
const live = toolbar ? " https://vercel.live" : "";

// 'unsafe-inline' scripts: Next.js bootstraps with inline scripts. Nonces would
// avoid this, but they force every page to render dynamically. 'unsafe-eval' is only needed by React's dev tooling. Code blocks
// are highlighted at build time, so no WebAssembly runs in the browser.
// vercel.live (and its Pusher socket) is the Vercel toolbar, which only runs on preview
// deployments, so only previews and `next dev` allow those hosts. Production and self-hosted builds, where
// VERCEL_ENV is unset, don't. The directives follow
// https://vercel.com/docs/vercel-toolbar/managing-toolbar.
// img-src allows only Unsplash, because a sample post (typescript-best-practices) embeds an image
// from it with <MediaContainer>. Add a host here before embedding images from another one, and
// drop Unsplash once the sample posts are replaced. The toolbar's own images (avatars, screenshots)
// come from vercel.live and vercel.com, so those two are allowed where the toolbar runs.
// media-src allows Apple's song previews, for the song on /about (src/lib/song-preview.ts).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${live}`,
  `style-src 'self' 'unsafe-inline'${live}`,
  `img-src 'self' data: blob: https://images.unsplash.com${toolbar ? " https://vercel.live https://vercel.com" : ""}`,
  "media-src 'self' https://audio-ssl.itunes.apple.com",
  `font-src 'self' data:${toolbar ? " https://vercel.live https://assets.vercel.com" : ""}`,
  `connect-src 'self'${live}${toolbar ? " wss://*.pusher.com" : ""}${isDev ? " ws:" : ""}`,
  `frame-src ${toolbar ? "https://vercel.live" : "'none'"}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // robots.txt already disallows everything while locked; this covers crawlers that ignore it.
          ...(locked ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
          // No `preload` until the site is on its own domain (issue #23). Once it is,
          // includeSubDomains forces HTTPS on every subdomain of that domain too.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
    ];
  },
  // After launch the holding page is still a public file, so send it home. Previews and local dev
  // keep it reachable for design work.
  async redirects() {
    if (locked || !isProduction(process.env)) return [];
    return [{ source: "/coming-soon.html", destination: "/", permanent: false }];
  },
  // While locked, every path serves public/coming-soon.html, before any page or file is checked,
  // so no page HTML or RSC payload leaves the server. Left out: the holding page, its font, the
  // favicon, and robots.txt and sitemap.xml (which say "nothing here").
  async rewrites() {
    if (!locked) return [];
    return {
      beforeFiles: [
        {
          // `$` ends each name, so /robots.txtx and the like are locked too.
          source:
            "/:path((?!(?:coming-soon\\.html|favicon\\.ico|robots\\.txt|sitemap\\.xml|fonts/Fraunces-Variable\\.woff2|fonts/Geist-Regular\\.ttf)$).*)",
          destination: "/coming-soon.html",
        },
      ],
    };
  },
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
