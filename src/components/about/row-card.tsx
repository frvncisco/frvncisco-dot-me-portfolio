import Image from "next/image";

// Stills of Nightframe's grain shapes, in public/shapes.
export type ShapeName =
  "arch" | "ball" | "coil" | "petal" | "pinwheel" | "pipe" | "quarter" | "tower" | "wheel";

type RowCardProps = {
  /** Decoration only. Give each card in a list a different one. */
  shape: ShapeName;
  /** A square picture in /public, at least 96px. Fills the square in place of the shape. */
  logo?: string;
  title: string;
  /** Where it was, or what is in it. */
  detail: string;
  dates?: string;
  description?: string;
};

// One job, course or group of skills. Goes inside Tabs, and stacks its date in a narrow one.
export function RowCard({ shape, logo, title, detail, dates, description }: RowCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-lg bg-muted p-4 forced-colors:border">
      <div className="flex size-(--row-mark-sm) shrink-0 items-center justify-center overflow-hidden rounded-md border bg-surface-2">
        {logo ? (
          <Image src={logo} alt="" width={48} height={48} className="size-full object-cover" />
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
