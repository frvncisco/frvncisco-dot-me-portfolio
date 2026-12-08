import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ThemeButton } from "./theme-button";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false },
};

// Full class names, so Tailwind can see them.
const COLORS = [
  ["background", "bg-background"],
  ["foreground", "bg-foreground"],
  ["muted", "bg-muted"],
  ["muted-foreground", "bg-muted-foreground"],
  ["border", "bg-border"],
  ["primary", "bg-primary"],
  ["primary-foreground", "bg-primary-foreground"],
  ["dither", "bg-dither"],
  ["ring", "bg-ring"],
];

const TYPE = [
  ["display", "font-heading text-display", "Sweats the UI"],
  ["h1", "font-heading text-h1", "Case study title"],
  ["h2", "font-heading text-h2", "Experience"],
  ["h3", "text-h3", "Senior Frontend Engineer"],
  ["h4", "text-h4", "What I built"],
  ["menu", "font-heading text-menu", "About"],
  ["lead", "text-lead", "I build web applications."],
  ["body-lg", "text-body-lg", "Tinkering with my homelab."],
  ["body", "text-body", "Frontend on the admissions team."],
  ["small", "text-small", "I reply within two days."],
  ["caption", "text-caption", "Piedmont Park, Atlanta"],
  ["button", "text-button", "Get in touch →"],
  ["label", "font-mono text-label", "About Work Contact"],
  ["meta", "font-mono text-meta", "NICHE · 2024"],
  ["code", "font-mono text-code", "const ui = details;"],
  ["wordmark", "font-heading text-wordmark", "FS"],
];

export default function StyleguidePage() {
  return (
    <Container as="main" className="flex flex-col gap-12">
      <header className="flex flex-col items-start gap-6">
        <h1 className="text-display">Styleguide</h1>
        <ThemeButton />
      </header>

      <section className="flex flex-col gap-6">
        <h2 className="text-h2">Color</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {COLORS.map(([name, swatch]) => (
            <li key={name} className="flex flex-col gap-2">
              <span data-color={name} className={`h-16 rounded-lg border ${swatch}`} />
              <span className="font-mono text-meta">--{name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-h2">Type</h2>
        <ul>
          {TYPE.map(([name, className, sample]) => (
            <li key={name} className="flex flex-col gap-2 border-t py-4 md:flex-row md:gap-8">
              <span className="font-mono text-meta text-muted-foreground md:w-40 md:shrink-0">
                text-{name}
              </span>
              <span data-type={name} className={className}>
                {sample}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-h2">Shape</h2>
        <ul className="flex gap-4 font-mono text-meta">
          <li className="rounded-lg border px-4 py-3">radius 10</li>
          <li className="rounded-chip border px-4 py-3">chip 6</li>
        </ul>
      </section>
    </Container>
  );
}
