import type { Metadata } from "next";
import { DATA } from "@/data/resume";

// A page's openGraph replaces the layout's as a whole (Next doesn't deep-merge), so repeat it all.
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/opengraph-image",
): Metadata {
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
      images: image,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
