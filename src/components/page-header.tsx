import type { ReactNode } from "react";
import { Actions } from "@/components/actions";
import { Glow } from "@/components/glow";
import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Lines the title up with a page of `Section`s instead of the column's edge. */
  reading?: boolean;
  /** Adds the glow. */
  texture?: boolean;
  /** Buttons under the title. */
  actions?: ReactNode;
};

// Has no rule of its own: the grid or spacer after it draws one.
export function PageHeader({ title, subtitle, reading, texture, actions }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden px-5 py-8 md:px-8 md:py-12",
        reading && "md:px-[max(--spacing(8),calc((100%-var(--measure))/2))]",
      )}
    >
      {texture && <Glow />}
      <BlurFade delay={0.04} className="flex flex-col items-start gap-3 md:gap-4">
        <h1 className="text-display">{title}</h1>
        {subtitle && (
          <p className="max-w-(--measure) text-lead text-muted-foreground">{subtitle}</p>
        )}
        {actions && <Actions className="mt-4">{actions}</Actions>}
      </BlurFade>
    </div>
  );
}
