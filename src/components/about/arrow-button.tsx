import { cn } from "@/lib/utils";

const PATHS = {
  previous: "M18 8H2M8 2L2 8L8 14",
  next: "M2 8H18M12 2L18 8L12 14",
};

// One borderless cell of the CarouselControls pair. A 40px cell from md up, with the tap
// area stretched 2px above and below (the cells touch, so it can't widen). Below md it is 44px
// square, to meet the 44px mobile touch-target rule.
export function ArrowButton({
  direction,
  disabled = false,
  onClick,
  className,
}: {
  direction: "previous" | "next";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "previous" ? "Previous photo" : "Next photo"}
      // aria-disabled, not disabled: a disabled button drops focus, so a keyboard user who
      // reaches the last photo would be sent back to the top of the page.
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      className={cn(
        "relative flex size-11 items-center justify-center text-foreground transition-colors duration-150 ease-out hover:bg-foreground/10 focus-visible:-outline-offset-2 aria-disabled:pointer-events-none aria-disabled:text-border md:size-10 md:after:absolute md:after:inset-x-0 md:after:-inset-y-0.5 forced-colors:aria-disabled:text-[GrayText]",
        className,
      )}
    >
      <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden>
        <path d={PATHS[direction]} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      </svg>
    </button>
  );
}
