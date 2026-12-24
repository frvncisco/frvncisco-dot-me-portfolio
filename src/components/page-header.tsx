import type { ReactNode } from "react";
import { Actions } from "@/components/actions";
import { GrainArt } from "@/components/grain-art";
import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Lines the title up with a page of `Section`s instead of the column's edge. */
  reading?: boolean;
  /** Puts grain art behind the header, as wide as the window. */
  texture?: boolean;
  /** Buttons under the title. */
  actions?: ReactNode;
};

// Has no rule of its own: the grid or spacer after it draws one. From md the art carries on behind
// the page box, which sits on top of it (`over-art` in ContentPage). Phones have no box, so there it
// ends with the header. The width needs PageShell's container.
export function PageHeader({ title, subtitle, reading, texture, actions }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative isolate px-5 py-8 md:px-8 md:py-12",
        texture && "pt-(--header-art-mobile) md:pt-(--header-art)",
        reading && "md:px-[max(--spacing(8),calc((100%-var(--measure))/2))]",
      )}
    >
      {texture && (
        <GrainArt
          picture="horizon"
          center={[0.68, 0.46]}
          phoneCenter={[0.68, 0.26]}
          quiet="band"
          className="inset-x-auto left-1/2 w-[100cqw] -translate-x-1/2 mask-b-from-35% md:bottom-[calc(-1*var(--header-overlap))] md:mask-b-from-45%"
        />
      )}
      <div data-quiet className="w-fit">
        <BlurFade delay={0.04} className="flex flex-col items-start gap-3 md:gap-4">
          <h1 className="text-display">{title}</h1>
          {subtitle && (
            <p
              className={cn(
                "max-w-(--measure-sm) text-body-lg text-muted-foreground md:max-w-(--measure)",
                texture && "text-foreground",
              )}
            >
              {subtitle}
            </p>
          )}
          {actions && <Actions className="mt-4">{actions}</Actions>}
        </BlurFade>
      </div>
    </div>
  );
}
