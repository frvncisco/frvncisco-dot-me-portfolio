import Image from "next/image";

import { Grain, Shape } from "@/components/grain";
import { OutLink } from "@/components/out-link";
import type { ShapeName } from "@/lib/grain/shapes";
import { cn } from "@/lib/utils";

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
  /** An empty slot, for a job that is still to come: on grain art. With an email
   * address as `href`, the card is the link and the title is plain text. */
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
        isOpen ? "relative isolate overflow-hidden bg-muted" : "bg-muted hover:bg-surface-2",
      )}
    >
      {isOpen && (
        // Kept at its own size, so that the light stays behind the square.
        <Grain
          picture="small-glow"
          core="tint"
          accent="tint-2"
          center={[0, 0.15]}
          className="absolute top-0 left-0 -z-1 h-50 min-h-full w-160 min-w-full contrast-more:opacity-40 forced-colors:hidden"
        />
      )}
      <div
        className={cn(
          "flex size-(--row-mark-sm) shrink-0 items-center justify-center overflow-hidden rounded-md",
          !logo && "border bg-surface-2",
          isOpen && "border-0 bg-background",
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
          <Shape
            name={shape}
            core="tint"
            accent="tint-2"
            size={32}
            className={cn(
              isOpen &&
                "transition-transform duration-(--duration-slow) ease-standard group-hover/card:rotate-180 motion-reduce:transition-none motion-reduce:group-hover/card:rotate-0",
            )}
          />
        )}
      </div>
      <div
        className={cn(
          "flex min-h-(--row-mark-sm) min-w-0 flex-1 flex-col justify-center gap-0.5 text-small",
          isOpen ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {/* On phones an unseen copy of the dates keeps their room beside the first line only, so the
            role below it gets the full width. */}
        <div className="relative flex items-baseline justify-between gap-4">
          <h2
            data-dates={dates}
            className="min-w-0 font-sans text-small max-md:flex-1 max-md:before:invisible max-md:before:float-right max-md:before:ml-4 max-md:before:tabular-nums max-md:before:content-[attr(data-dates)]"
          >
            {href && !isOpen ? (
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
            {role && (
              // On phones the role has its own line, without the slash.
              <>
                <span className="max-md:hidden">{"\u00a0/ "}</span>
                <span className="max-md:block">{role}</span>
              </>
            )}
          </h2>
          {dates && (
            <p className="whitespace-nowrap tabular-nums max-md:absolute max-md:top-0 max-md:right-0">
              {dates}
            </p>
          )}
        </div>
        {description && <p>{description}</p>}
      </div>
      {isOpen && href && (
        <OutLink
          href={href}
          draggable={false}
          aria-label="Email me about this open spot"
          className="absolute inset-0 rounded-lg focus-visible:-outline-offset-2"
        />
      )}
    </div>
  );
}
