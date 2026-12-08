import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lab } from "./lab";

const hidden = process.env.NODE_ENV === "production";

// No title in production either, so the 404 doesn't name the page.
export function generateMetadata(): Metadata {
  return hidden ? {} : { title: "Ripple lab", robots: { index: false } };
}

// Playground for the hero ripples. Every `next build` hides it, staging included.
export default function DitherLabPage() {
  if (hidden) notFound();
  return <Lab />;
}
