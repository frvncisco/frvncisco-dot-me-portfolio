import BlurFade from "@/components/magicui/blur-fade";

// Penpot's page header: a 96px / 160px band plus its 1px rule. Goes outside <Container>, so the
// rule reaches the column's side borders. A minimum height, so zoomed text isn't clipped.
export function PageHeader({ title }: { title: string }) {
  return (
    <div className="flex min-h-[97px] items-center border-b px-5 md:min-h-[161px] md:px-8">
      <BlurFade delay={0.04}>
        <h1 className="text-display">{title}</h1>
      </BlurFade>
    </div>
  );
}
