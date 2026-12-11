import { cn } from "@/lib/utils";
import { ArrowButton } from "./arrow-button";

// Penpot's "Carousel controls": two cells in one 1px outline with a 1px divider. The opaque fill
// keeps the arrows readable over any photo. Position is shown by the peek and the disabled
// arrows; the hidden live region tells screen readers.
export function CarouselControls({
  canPrev,
  canNext,
  status,
  onPrev,
  onNext,
  className,
}: {
  canPrev: boolean;
  canNext: boolean;
  status: string;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex border bg-background", className)}>
      <ArrowButton direction="previous" disabled={!canPrev} onClick={onPrev} />
      <span aria-hidden className="w-px bg-border" />
      <ArrowButton direction="next" disabled={!canNext} onClick={onNext} />
      <p aria-live="polite" aria-atomic className="sr-only">
        {status}
      </p>
    </div>
  );
}
