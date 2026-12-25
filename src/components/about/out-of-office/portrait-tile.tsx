import Image from "next/image";
import { Grain } from "@/components/grain";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { cn } from "@/lib/utils";
import { Tile, TileCaption } from "./tile";

const { title, line, src, alt } = OUT_OF_OFFICE.portrait;

// Full class names, so Tailwind can see them. The outer two trade heights on hover.
const HEIGHTS = {
  low: "h-[30%] group-hover/tile:h-[74%]",
  middle: "h-[52%]",
  high: "h-[74%] group-hover/tile:h-[30%]",
};

function Column({ height }: { height: keyof typeof HEIGHTS }) {
  return (
    <span
      className={cn(
        "relative w-4.5 shrink-0 overflow-hidden rounded-full transition-[height] duration-(--duration-slow) ease-spring motion-reduce:transition-none @max-[22.5rem]:w-4 @max-[20rem]:w-3",
        HEIGHTS[height],
      )}
    >
      {/* As tall as the tallest column can get, so it isn't drawn again while the column moves. */}
      <Grain
        picture="glow"
        core="tint"
        accent="tint-2"
        center={[0.5, 1]}
        className="absolute inset-x-0 bottom-0 h-66"
      />
    </span>
  );
}

// The portrait in a pill between stepped columns, after Art Deco towers.
export function PortraitTile() {
  // In a narrow tile the columns get thinner, so the portrait keeps its size.
  return (
    <Tile tall>
      <TileCaption isCentered title={title} line={line} />
      <div className="absolute inset-x-0 top-5.5 flex h-66 origin-top items-end justify-center gap-2 [--spacing:4px] @max-[22.5rem]:gap-1 @max-[18.75rem]:scale-90">
        <Column height="low" />
        <Column height="middle" />
        <Column height="high" />
        <span className="h-full w-46 shrink-0 rounded-full border-2 border-tint p-2">
          <Image
            src={src}
            alt={alt}
            width={368}
            height={528}
            sizes="164px"
            className="size-full rounded-full object-cover object-[38%_50%]"
          />
        </span>
        <Column height="high" />
        <Column height="middle" />
        <Column height="low" />
      </div>
    </Tile>
  );
}
