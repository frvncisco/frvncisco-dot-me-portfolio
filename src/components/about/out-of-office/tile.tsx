import type { ComponentProps, ReactNode } from "react";
import { BrandIcon } from "@/components/brand-icon";
import { OutLink } from "@/components/out-link";
import type { ProfileLink } from "@/data/out-of-office";
import { cn } from "@/lib/utils";

type TileProps = ComponentProps<"div"> & {
  /** Two columns. One on phones. */
  wide?: boolean;
  /** Two rows. */
  tall?: boolean;
};

// Nightframe's Tile: a plain box with artwork, and a <TileCaption> at the bottom. It's a container,
// so size what's inside by the tile and not by the window. Art inside plays while the pointer is on
// the tile (`data-tile`). It clips, because `overflow-hidden` lets Safari scroll the tile sideways to a
// focused button. Put the caption first, so that its title is read before the controls. Art takes
// `[--spacing:4px]`: it keeps its size when people enlarge the text, and leaves the room to the words.
export function Tile({ wide = false, tall = false, className, ...props }: TileProps) {
  return (
    <div
      data-tile
      className={cn(
        "group/tile [container-type:size] relative isolate overflow-clip rounded-lg bg-muted forced-colors:border",
        wide && "md:col-span-2",
        tall && "row-span-2",
        className,
      )}
      {...props}
    />
  );
}

type TileCaptionProps = {
  title: ReactNode;
  line?: ReactNode;
  links?: readonly ProfileLink[];
  /** The one large tile: a larger title, with the line at the right. */
  isLead?: boolean;
  isCentered?: boolean;
  /** Reads the words out when a press changes them. */
  isLive?: boolean;
  /** Fades it out and takes its links away. */
  isHidden?: boolean;
  className?: string;
};

// The words of a tile, which let presses through to what's behind them, and its icon links.
export function TileCaption({
  title,
  line,
  links = [],
  isLead = false,
  isCentered = false,
  isLive = false,
  isHidden = false,
  className,
}: TileCaptionProps) {
  return (
    <div
      inert={isHidden}
      className={cn(
        "pointer-events-none absolute inset-x-4 bottom-4 z-1 flex items-end justify-between gap-4 @max-[14rem]:flex-col @max-[14rem]:items-start @max-[14rem]:gap-2 **:[a]:pointer-events-auto",
        isCentered && "justify-center text-center",
        isHidden && "opacity-0",
        className,
      )}
    >
      <div
        aria-live={isLive ? "polite" : undefined}
        className={cn(
          "min-w-0",
          isLead && "flex flex-1 flex-wrap items-baseline justify-between gap-x-4",
        )}
      >
        <h3
          className={cn("font-heading text-balance", isLead ? "text-tile-lead" : "text-tile-title")}
        >
          {title}
        </h3>
        {line && <p className="text-small text-balance text-muted-foreground">{line}</p>}
      </div>
      {links.length > 0 && (
        <div className="flex shrink-0 gap-2">
          {links.map(({ label, href, icon }) => (
            <OutLink
              key={label}
              href={href}
              aria-label={label}
              title={label}
              className="flex size-(--control-touch) items-center justify-center rounded-md bg-surface-2 transition-colors hover:bg-surface-3 motion-reduce:transition-none forced-colors:border"
            >
              <BrandIcon name={icon} />
            </OutLink>
          ))}
        </div>
      )}
    </div>
  );
}
