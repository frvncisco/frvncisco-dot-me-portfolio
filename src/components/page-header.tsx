import type { ReactNode } from "react";
import { Actions } from "@/components/actions";
import { GrainArt } from "@/components/grain-art";
import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

// Nightframe's noises that a header uses, and where the light of each sits.
const ART = {
  horizon: { center: [0.68, 0.46], phoneCenter: [0.68, 0.26] },
  sheen: { center: [0.5, 0.5], phoneCenter: [0.5, 0.5] },
} as const;

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Lines the title up with a page of `Section`s instead of the column's edge. */
  reading?: boolean;
  /** Puts grain art behind the header, as wide as the window. */
  texture?: boolean;
  art?: keyof typeof ART;
  /** Fills the screen, with a very large title at its foot and the art up behind the nav. */
  fill?: boolean;
  /** Buttons under the title. */
  actions?: ReactNode;
};

// Has no rule of its own: what follows draws one. The art's width needs PageShell's
// container.
export function PageHeader({
  title,
  subtitle,
  reading,
  texture,
  art = "horizon",
  fill,
  actions,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative isolate px-5 py-8 md:px-8 md:py-12",
        texture && !fill && "pt-(--header-art-mobile) md:pt-(--header-art)",
        fill &&
          "flex min-h-[max(480px,calc(100svh-var(--nav-height-now)-var(--nav-gap)))] flex-col justify-end",
        reading && "md:px-[max(--spacing(8),calc((100%-var(--measure))/2))]",
      )}
    >
      {texture && (
        <GrainArt
          picture={art}
          {...ART[art]}
          quiet={fill ? "corner" : "band"}
          className={cn(
            "inset-x-auto left-1/2 w-[100cqw] -translate-x-1/2",
            fill
              ? "top-[calc(-1*(var(--nav-height-now)+var(--nav-gap)))] mask-b-from-70%"
              : "mask-b-from-35%",
          )}
        />
      )}
      <div data-quiet className="flex w-fit max-w-full flex-col items-start gap-3 md:gap-4">
        {/* No entrance fade: a heading that starts invisible doesn't count as the largest paint. */}
        <h1
          className={cn("max-w-full wrap-break-word", fill ? "text-display-3xl" : "text-display")}
        >
          {title}
        </h1>
        {(subtitle || actions) && (
          <BlurFade delay={0.04} className="flex flex-col items-start gap-3 md:gap-4">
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
        )}
      </div>
    </div>
  );
}
