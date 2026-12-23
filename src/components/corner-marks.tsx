// The four small squares on a frame's corners. The parent needs `relative` and a 1px border.
export function CornerMarks() {
  return [
    "-top-[5px] -left-[5px]",
    "-top-[5px] -right-[5px]",
    "-bottom-[5px] -left-[5px]",
    "-right-[5px] -bottom-[5px]",
  ].map((position) => (
    <span
      key={position}
      aria-hidden="true"
      className={`pointer-events-none absolute z-1 size-(--corner-mark) border bg-background ${position}`}
    />
  ));
}
