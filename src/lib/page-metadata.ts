import type { Metadata } from "next";
import { DATA } from "@/data/resume";

// A page's openGraph replaces the layout's as a whole (Next doesn't deep-merge), so repeat what
// every page shares. The image, with its size and alt text, comes from the `opengraph-image` file
// beside the page.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      siteName: DATA.name,
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
