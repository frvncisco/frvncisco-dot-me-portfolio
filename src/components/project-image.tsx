/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

// The only client part of a project card: it needs state to swap in the gray block when the
// image fails to load. Keeping it separate leaves the card (and react-markdown) on the server.
export function ProjectImage({ src, alt }: { src: string; alt: string }) {
  // Keyed on the URL that failed, so a new src gets a fresh try without a `key` from the caller.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return <div className="h-48 w-full bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="h-48 w-full object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
