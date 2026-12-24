"use client";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { Photo } from "@/lib/about-photos";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { CarouselControls } from "./carousel-controls";
import { PhotoCard } from "./photo-card";

// `align` keeps a card at the track's left inset (Embla measures from the track's own edge, where
// shadcn's -ml-4 and the items' pl-4 cancel out). Embla's default containScroll stops at the last
// card, whose right margin repeats that inset, so no empty track follows it. Where two cards fit,
// there are fewer stops than photos. Reduced motion jumps with no easing.
const OPTIONS = {
  align: () => 20,
  inViewThreshold: 0.95,
  breakpoints: {
    "(min-width: 48rem)": { align: () => 32 },
    "(prefers-reduced-motion: reduce)": { duration: 0 },
  },
} as const;

// What the live region says: the photos fully in view, such as "Photos 2 to 3 of 3".
function describe(shown: number[], count: number) {
  const first = Math.min(...shown) + 1;
  const last = Math.max(...shown) + 1;
  return first === last ? `Photo ${first} of ${count}` : `Photos ${first} to ${last} of ${count}`;
}

export function PhotoCarousel({ photos, className }: { photos: Photo[]; className?: string }) {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!api) return;
    // Silent until someone moves the photos, so nothing is read out on load.
    let moved = false;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
      const shown = api.slidesInView();
      if (moved && shown.length) setStatus(describe(shown, photos.length));
    };
    const onSelect = () => {
      moved = true;
      update();
    };
    update();
    api.on("select", onSelect).on("reInit", update).on("slidesInView", update);
    return () => {
      api.off("select", onSelect).off("reInit", update).off("slidesInView", update);
    };
  }, [api, photos.length]);

  if (photos.length === 0) return null;

  if (photos.length === 1) {
    return (
      <div className={cn("px-5 pt-8 pb-6 md:px-8", className)}>
        <PhotoCard {...photos[0]} className="w-full max-w-[400px]" />
      </div>
    );
  }

  return (
    <Carousel
      setApi={setApi}
      opts={OPTIONS}
      aria-label="Photos of Francisco"
      className={cn(
        // Fades the right edge of the track (Embla's viewport, which shadcn gives no className) so
        // the peeking card trails off, until the last card is in place. A mask, not an overlay, so
        // it fades to whatever is behind. The arrows sit outside the viewport and stay solid.
        canNext &&
          "[--fade:3rem] md:[--fade:7rem] [&_[data-slot=carousel-content]]:[mask-image:linear-gradient(to_right,#000_calc(100%-var(--fade)),transparent)]",
        className,
      )}
    >
      <CarouselContent className="pt-8 pb-6 pl-5 md:pl-8 xl:pb-0">
        {photos.map((photo, i) => (
          <CarouselItem
            key={i}
            aria-label={`${i + 1} of ${photos.length}`}
            className="basis-auto pl-4 last:mr-5 md:last:mr-8"
          >
            <PhotoCard {...photo} />
          </CarouselItem>
        ))}
      </CarouselContent>
      {/* Outside Embla's track, so it stays put while the cards move, and after it in tab order.
          Its bottom sits 16px above the card's: 32px top padding + card height (PhotoCard's
          min(400px, 80vw) at 20:21) - 16px, then lifted by its own height. */}
      <CarouselControls
        className="absolute top-[calc(16px+min(400px,80vw)*1.05)] right-4 -translate-y-full"
        canPrev={canPrev}
        canNext={canNext}
        status={status}
        onPrev={() => api?.scrollPrev()}
        onNext={() => api?.scrollNext()}
      />
    </Carousel>
  );
}
