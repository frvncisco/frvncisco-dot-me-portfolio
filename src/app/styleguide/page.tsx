import type { Metadata } from "next";
import { Container } from "@/components/container";
import { themeColors } from "@/lib/theme-colors";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false },
};

// Full class names, so Tailwind can see them.
const TYPE = [
  ["statement", "font-heading text-statement", "I’m Francisco Santana"],
  ["display-3xl", "font-heading text-display-3xl", "Coming soon"],
  ["display-2xl", "font-heading text-display-2xl", "About"],
  ["display", "font-heading text-display", "Sweats the UI"],
  ["h1", "font-heading text-h1", "Case study title"],
  ["h2", "font-heading text-h2", "Experience"],
  ["h3", "text-h3", "Frontend Software Engineer"],
  ["h4", "text-h4", "What I built"],
  ["menu", "font-heading text-menu", "About"],
  ["tile-lead", "font-heading text-tile-lead", "One more photo, then we can go."],
  ["tile-title", "font-heading text-tile-title", "Window seat, always"],
  ["tile-figure", "font-heading text-tile-figure", "6:12"],
  ["body-lg", "text-body-lg", "Tinkering with my homelab."],
  ["body", "text-body", "Frontend on the admissions team."],
  ["small", "text-small", "I reply within two days."],
  ["caption", "text-caption", "Piedmont Park, Atlanta"],
  ["button", "text-button", "Work with me"],
  ["button-sm", "text-button-sm", "Copy settings"],
  ["label", "font-mono text-label", "About Work Contact"],
  ["meta", "font-mono text-meta", "NICHE · 2024"],
  ["code", "font-mono text-code", "const ui = details;"],
  ["wordmark", "font-name text-wordmark", "Francisco Santana"],
];

export default function StyleguidePage() {
  return (
    <Container as="main" className="flex flex-col gap-12">
      <h1 className="text-display">Styleguide</h1>

      <section className="flex flex-col gap-6">
        <h2 className="text-h2">Color</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {Object.keys(themeColors).map((name) => (
            <li key={name} className="flex flex-col gap-2">
              <span
                data-color={name}
                className="h-16 rounded-md border"
                style={{ background: `var(--${name})` }}
              />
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
          <li className="rounded-lg border px-4 py-3">lg 16</li>
          <li className="rounded-md border px-4 py-3">md 8</li>
          <li className="rounded-sm border px-4 py-3">sm 6</li>
        </ul>
      </section>
    </Container>
  );
}
