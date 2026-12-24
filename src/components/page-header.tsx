import type { ReactNode } from "react";
import { Actions } from "@/components/actions";
import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Lines the title up with a page of `Section`s instead of the column's edge. */
  reading?: boolean;
  /** For the art header, which is not built yet. */
  texture?: boolean;
  /** Buttons under the title. */
  actions?: ReactNode;
};

// Has no rule of its own: the grid or spacer after it draws one. `texture` draws nothing yet: the art
// header is a follow-up.
export function PageHeader({ title, subtitle, reading, actions }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "px-5 py-8 md:px-8 md:py-12",
        reading && "md:px-[max(--spacing(8),calc((100%-var(--measure))/2))]",
      )}
    >
      <BlurFade delay={0.04} className="flex flex-col items-start gap-3 md:gap-4">
        <h1 className="text-display">{title}</h1>
        {subtitle && (
          <p className="max-w-(--measure) text-body-lg text-muted-foreground">{subtitle}</p>
        )}
        {actions && <Actions className="mt-4">{actions}</Actions>}
      </BlurFade>
    </div>
  );
}
