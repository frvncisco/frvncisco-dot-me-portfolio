import Image from "next/image";

// Stills of Nightframe's grain shapes, in public/shapes.
export type ShapeName =
  "arch" | "ball" | "coil" | "petal" | "pinwheel" | "pipe" | "quarter" | "tower" | "wheel";

/** What fills the square at the start of a card: a logo, or a shape until there is one. */
export type Mark = {
  /** Decoration only. Give each card in a list a different one. */
  shape?: ShapeName;
  /** A square picture in /public, at least 96px, or an SVG with its own margin. */
  logo?: string;
};

type RowCardProps = Mark & {
  title: string;
  /** Where it was, what is in it, or what it is for. */
  detail: string;
  dates?: string;
  description?: string;
};

// One job, course, group of skills or tool. Goes inside Tabs, and stacks its date in a narrow one.
export function RowCard({ shape = "ball", logo, title, detail, dates, description }: RowCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-lg bg-muted p-4 transition-colors hover:bg-surface-2 motion-reduce:transition-none forced-colors:border">
      <div className="flex size-(--row-mark-sm) shrink-0 items-center justify-center overflow-hidden rounded-md border bg-surface-2">
        {logo ? (
          <Image
            src={logo}
            alt=""
            width={48}
            height={48}
            draggable={false}
            className="size-full object-cover"
          />
        ) : (
          // Unoptimized: it is already small, and grain doesn't survive being compressed again.
          <Image src={`/shapes/${shape}.webp`} alt="" width={32} height={32} unoptimized />
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-0.5 text-small text-muted-foreground">
        <div className="flex flex-col justify-between gap-x-4 gap-y-0.5 @lg:flex-row @lg:items-baseline">
          <h2 className="font-sans text-h4 text-foreground">{title}</h2>
          {dates && <p className="font-mono text-meta whitespace-nowrap">{dates}</p>}
        </div>
        <p>{detail}</p>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
