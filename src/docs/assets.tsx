/// <reference types="vite/client" />
// The galleries of the Assets docs page. Storybook only: nothing on the site imports this.
import { BrandIcon, brandNames } from "@/components/brand-icon";
import { Grain, Shape } from "@/components/grain";
import { Icon, iconNames } from "@/components/icons";
import { Logo } from "@/components/logo";
import { PICTURES, type PictureName } from "@/lib/grain/art";
import { SHAPES, type ShapeName } from "@/lib/grain/shapes";
import { themeColors } from "@/lib/theme-colors";

// Only the file names are read. The files are served from public/ (staticDirs).
const IMAGES = Object.keys(import.meta.glob("../../public/{logos,films,nav}/*")).map((path) =>
  path.replace("../../public", ""),
);

// Full class names, so Tailwind can see them.
const TYPE = [
  ["statement", "font-heading text-statement", "I’m Francisco Santana"],
  ["display-3xl", "font-heading text-display-3xl", "Coming soon"],
  ["display-2xl", "font-heading text-display-2xl", "About"],
  ["display", "font-heading text-display", "Sweats the UI"],
  ["h1", "font-heading text-h1", "Page title"],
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

const GRID = "grid grid-cols-2 gap-4 text-foreground sm:grid-cols-3 lg:grid-cols-4";
const NAME = "font-mono text-meta text-muted-foreground";

export function Colors() {
  return (
    <ul className={GRID}>
      {Object.entries(themeColors).map(([name, value]) => (
        <li key={name} className="flex flex-col gap-2">
          <span className="h-16 rounded-md border" style={{ background: value }} />
          <span className="font-mono text-meta">--{name}</span>
          <span className={NAME}>{value}</span>
        </li>
      ))}
    </ul>
  );
}

export function Type() {
  return (
    <ul className="text-foreground">
      {TYPE.map(([name, className, sample]) => (
        <li key={name} className="flex flex-col gap-2 border-t py-4 md:flex-row md:gap-8">
          <span className={`${NAME} md:w-40 md:shrink-0`}>text-{name}</span>
          <span className={className}>{sample}</span>
        </li>
      ))}
    </ul>
  );
}

export function Radius() {
  return (
    <ul className="flex gap-4 font-mono text-meta text-foreground">
      <li className="rounded-lg border px-4 py-3">lg 16</li>
      <li className="rounded-md border px-4 py-3">md 8</li>
      <li className="rounded-sm border px-4 py-3">sm 6</li>
    </ul>
  );
}

export function LogoMark() {
  return (
    <div className="flex items-end gap-8 text-foreground">
      <Logo />
      <Logo width={64} height={64} />
      <Logo width={128} height={128} />
    </div>
  );
}

export function Icons() {
  return (
    <ul className={GRID}>
      {iconNames.map((name) => (
        <li key={name} className="flex items-center gap-3">
          <Icon name={name} />
          <span className={NAME}>{name}</span>
        </li>
      ))}
      {brandNames.map((name) => (
        <li key={name} className="flex items-center gap-3">
          <BrandIcon name={name} />
          <span className={NAME}>{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Patterns() {
  return (
    <ul className={GRID}>
      {(Object.keys(PICTURES) as PictureName[]).map((name) => (
        <li key={name} className="flex flex-col gap-2">
          <span className="block aspect-square overflow-hidden rounded-md">
            <Grain picture={name} core="dusk-lavender" accent="dusk-amber" />
          </span>
          <span className={NAME}>{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function CutOuts() {
  return (
    <ul className={GRID}>
      {(Object.keys(SHAPES) as ShapeName[]).map((name) => (
        <li key={name} className="flex flex-col items-center gap-3 rounded-md border p-6">
          <Shape name={name} core="dusk-lavender" accent="dusk-amber" size={96} />
          <span className={NAME}>{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Images() {
  return (
    <ul className={GRID}>
      {IMAGES.map((src) => (
        <li key={src} className="flex flex-col gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- shows the file as it is */}
          <img src={src} alt="" className="h-24 rounded-md border object-contain p-2" />
          <span className={`${NAME} break-all`}>{src}</span>
        </li>
      ))}
    </ul>
  );
}
