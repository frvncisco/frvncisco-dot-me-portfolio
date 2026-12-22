/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

// The only client part of a project card: it needs state to swap in the gray block when the
// image fails to load. Keeping it separate leaves the card (and react-markdown) on the server.
export function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="h-48 w-full bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="h-48 w-full object-cover"
      onError={() => setImageError(true)}
    />
  );
}
