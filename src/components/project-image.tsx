/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

// The only client part of a project card: it needs state to drop an image that fails to load, which
// leaves the card's plain panel showing. Fills its parent.
export function ProjectImage({ src, alt }: { src?: string; alt: string }) {
  // Keyed on the URL that failed, so a new src gets a fresh try without a `key` from the caller.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="size-full object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
