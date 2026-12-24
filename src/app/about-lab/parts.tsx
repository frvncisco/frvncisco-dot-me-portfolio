import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Prototypes of the About page, after wonder.design's ruled grid. Shown in dev and on Vercel
// preview deployments (a preview is a production build, so NODE_ENV alone would hide them there);
// hidden in every other build, including production. Delete the whole folder to drop them.
const hidden = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

// No title in production either, so the 404 doesn't name the page.
export function labMetadata(title: string): Metadata {
  return hidden ? {} : { title: `About lab: ${title}`, robots: { index: false } };
}

export function gate() {
  if (hidden) notFound();
}

export const VARIANTS = [
  { slug: "ledger", name: "Ledger", thesis: "Wonder's ruled grid, closest to the current page." },
  { slug: "canvas", name: "Canvas", thesis: "The page as a design canvas: rulers, frames, a pin." },
  {
    slug: "spec",
    name: "Spec sheet",
    thesis: "About as a component spec: facts, props, changelog.",
  },
  {
    slug: "manifesto",
    name: "Manifesto",
    thesis: "Editorial: one big statement, principles, roadmap.",
  },
  { slug: "timeline", name: "Timeline", thesis: "A year-by-year log with a sticky year column." },
  {
    slug: "dusk",
    name: "Dusk",
    thesis: "Picks up the home page's art, then shows the craft in cells.",
  },
] as const;

// Mono uppercase eyebrow, as on Wonder's section labels.
export function Eyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("font-mono text-label text-muted-foreground", className)} {...props} />;
}

// Wonder's two-tone sentence: a lead phrase, then the rest dimmed.
export function TwoTone({ lead, rest }: { lead: string; rest: string }) {
  return (
    <>
      {lead} <span className="text-muted-foreground">{rest}</span>
    </>
  );
}

// "01 / Experience" over an h2, in its own ruled cell.
export function SectionHead({
  index,
  title,
  id,
  className,
}: {
  index: string;
  title: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2 px-5 pt-12 pb-6 md:px-8 md:pt-16", className)}>
      <Eyebrow aria-hidden>{index}</Eyebrow>
      <h2 id={id} className="text-h2">
        {title}
      </h2>
    </div>
  );
}

// Square chip in the grid's hairline.
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex h-8 items-center border px-3 font-mono text-meta text-foreground">
      {children}
    </li>
  );
}

// Diagonal hatching, as in Wonder's gutters. Decoration only.
export function Hatch({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "bg-[repeating-linear-gradient(135deg,var(--border)_0_1px,transparent_1px_9px)]",
        className,
      )}
    />
  );
}

// A ruler: short ticks every 8px, long ones every 80px. Decoration only.
export function Ruler({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-3 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_right,var(--border)_1px,transparent_1px)] bg-size-[8px_5px,80px_12px] bg-bottom-left bg-repeat-x",
        className,
      )}
    />
  );
}

// Dusk glow along a band's bottom edge. Only foreground text may sit on it: muted text drops to
// about 3.8:1 over the brightest part.
export function DuskGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_20%_120%,color-mix(in_srgb,var(--dusk-lavender)_40%,transparent),transparent),radial-gradient(50%_80%_at_85%_125%,color-mix(in_srgb,var(--dusk-amber)_35%,transparent),transparent)] opacity-80",
        className,
      )}
    />
  );
}

// Square link styled as a button, the site's only kind: no rounding, 1px rule, 44px tall.
export function CellLink({
  href,
  children,
  solid,
}: {
  href: string;
  children: React.ReactNode;
  solid?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-11 items-center gap-2 border px-5 font-mono text-label transition-colors",
        solid
          ? "border-foreground bg-foreground text-background hover:bg-foreground/85"
          : "bg-background hover:bg-muted",
      )}
    >
      {children}
    </Link>
  );
}

// Switches between prototypes; sits above each one so they're quick to compare.
export function LabBar({ current }: { current: string }) {
  return (
    <nav aria-label="About prototypes" className="overflow-x-auto border-b">
      <ul className="flex font-mono text-label">
        <li className="flex">
          <Link
            href="/about-lab"
            className="flex h-11 items-center px-5 hover:bg-muted focus-visible:-outline-offset-2 md:px-8"
          >
            Lab
          </Link>
        </li>
        <li className="flex border-l">
          <Link
            href="/about"
            className="flex h-11 items-center px-4 hover:bg-muted focus-visible:-outline-offset-2"
          >
            Current
          </Link>
        </li>
        {VARIANTS.map((v) => (
          <li key={v.slug} className="flex border-l">
            <Link
              href={`/about-lab/${v.slug}`}
              aria-current={v.slug === current ? "page" : undefined}
              className="flex h-11 items-center px-4 whitespace-nowrap hover:bg-muted focus-visible:-outline-offset-2 aria-[current=page]:shadow-[inset_0_-3px_0_var(--ring)]"
            >
              {v.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
