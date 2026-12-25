import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The custom --text-* names from tokens.css. Without them tailwind-merge reads
// `text-display` and friends as colors and drops them next to a real one.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "statement",
        "display",
        "display-2xl",
        "display-3xl",
        "h1",
        "h2",
        "h3",
        "h4",
        "menu",
        "body-lg",
        "body",
        "small",
        "caption",
        "button",
        "button-sm",
        "label",
        "meta",
        "code",
        "wordmark",
        "tile-title",
        "tile-lead",
        "tile-figure",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  // Use UTC to ensure consistent formatting between server and client
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

// Frontmatter images may be absolute (e.g. Unsplash) or site-relative; only prefix the latter.
export function absoluteUrl(path: string, base: string) {
  return /^https?:\/\//.test(path) ? path : new URL(path, base).toString();
}
