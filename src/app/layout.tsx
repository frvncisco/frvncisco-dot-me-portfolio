import { PageShell } from "@/components/page-shell";
import { DATA } from "@/data/resume";
import { siteUrl } from "@/lib/site-url";
import { themeScript } from "@/lib/theme-script";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

// Self-hosted (latin subset, Google Fonts' variable file with the opsz, wght, SOFT and WONK axes), so
// the build doesn't need to reach Google. The variation settings are in globals.css.
const fraunces = localFont({
  src: "../../public/fonts/Fraunces-Variable.woff2",
  weight: "100 900",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: siteUrl,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The font variables must sit on <html>: `@theme inline` in globals.css declares
      // `--font-*: var(--font-geist-*)` on :root, and var() resolves where it is declared.
      className={cn(GeistSans.variable, fraunces.variable, GeistMono.variable)}
      // About sets `data-theme` before React starts (lib/theme-script.ts).
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-background font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-2 focus-visible:z-40 focus-visible:rounded-md focus-visible:bg-primary focus-visible:px-4 focus-visible:py-3 focus-visible:text-button-sm focus-visible:text-primary-foreground forced-colors:focus-visible:border"
        >
          Skip to content
        </a>
        <PageShell>{children}</PageShell>
        {/* Vercel serves the script, so anywhere else it would 404 in the console. */}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
