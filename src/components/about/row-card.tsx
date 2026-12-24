import Image from "next/image";

import { OutLink } from "@/components/out-link";
import { cn } from "@/lib/utils";

// Stills of Nightframe's grain shapes, in public/shapes.
export type ShapeName =
  "arch" | "ball" | "coil" | "petal" | "pinwheel" | "pipe" | "quarter" | "tower" | "wheel";

/** What fills the square at the start of a card: a logo, or a shape until there is one. */
export type Mark = {
  /** Decoration only. Give each card in a list a different one. */
  shape?: ShapeName;
  /** A square picture in /public, at least 96px, or an SVG. Its own background fills the square. */
  logo?: string;
};

type RowCardProps = Mark & {
  /** The company, school, group or tool. */
  title: string;
  /** Where the title leads, in a new tab. */
  href?: string;
  /** The job there, after a slash. */
  role?: string;
  dates?: string;
  /** One line under the title. */
  description?: string;
  /** An empty slot, for a job that is still to come: a dashed outline, and the shape turns on hover. */
  isOpen?: boolean;
};

// One job, course, group of skills or tool, all in one type size. Goes inside Tabs.
export function RowCard({
  shape = "ball",
  logo,
  title,
  href,
  role,
  dates,
  description,
  isOpen = false,
}: RowCardProps) {
  return (
    <div
      className={cn(
        "group/card flex items-start gap-4 rounded-lg p-4 transition-colors motion-reduce:transition-none forced-colors:border",
        // The outline sits inside the box, so an open card is as big as the others.
        isOpen
          ? "outline-1 -outline-offset-1 outline-muted-foreground/60 outline-dashed hover:bg-muted"
          : "bg-muted hover:bg-surface-2",
      )}
    >
      <div
        className={cn(
          "flex size-(--row-mark-sm) shrink-0 items-center justify-center overflow-hidden rounded-md",
          !logo && "border bg-surface-2",
          isOpen && "border-dashed border-muted-foreground/60 bg-transparent",
        )}
      >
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
          <Image
            src={`/shapes/${shape}.webp`}
            alt=""
            width={32}
            height={32}
            unoptimized
            className={cn(
              isOpen &&
                "transition-transform duration-700 ease-out group-hover/card:rotate-180 motion-reduce:transition-none motion-reduce:group-hover/card:rotate-0",
            )}
          />
        )}
      </div>
      <div className="flex min-h-(--row-mark-sm) min-w-0 flex-1 flex-col justify-center gap-0.5 text-small text-muted-foreground">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="min-w-0 font-sans text-small">
            {href ? (
              // Underlined like the nav's links. The padding makes it easy to tap and moves nothing.
              // Not draggable, because that would get in the way of dragging a list that moves.
              <OutLink
                href={href}
                draggable={false}
                className="-mx-1 px-1 py-3.5 font-medium text-foreground underline decoration-foreground/45 decoration-1 underline-offset-4 transition-[text-decoration-color] hover:decoration-foreground motion-reduce:transition-none"
              >
                {title}
              </OutLink>
            ) : (
              <span className="font-medium text-foreground">{title}</span>
            )}
            {role && `\u00a0/ ${role}`}
          </h2>
          {dates && <p className="whitespace-nowrap tabular-nums">{dates}</p>}
        </div>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
