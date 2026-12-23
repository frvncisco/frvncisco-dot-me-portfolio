import { useId, type ReactNode } from "react";
import { Actions } from "@/components/actions";
import { cn } from "@/lib/utils";

type SectionProps = {
  title: string;
  eyebrow?: string;
  /** Makes the section a jump target. The page shell keeps it clear of the sticky nav. */
  id?: string;
  /** Larger text with more room between paragraphs, for sections that are read. */
  prose?: boolean;
  /** Buttons after the content. */
  actions?: ReactNode;
  children: ReactNode;
};

// One titled block in reading width. Goes inside a CellGrid, which draws the lines between them.
export function Section({ title, eyebrow, id, prose, actions, children }: SectionProps) {
  const headingId = useId();
  return (
    <section id={id} aria-labelledby={headingId} className="min-w-0 bg-background p-6">
      <div className="mx-auto max-w-(--measure) py-10">
        <div className="mb-6 flex flex-col gap-3">
          {eyebrow && <p className="font-mono text-label text-muted-foreground">{eyebrow}</p>}
          <h2 id={headingId} className="text-h2">
            {title}
          </h2>
        </div>
        <div className={cn("flex flex-col", prose ? "gap-6 text-body-lg" : "gap-4 text-body")}>
          {children}
          {actions && <Actions>{actions}</Actions>}
        </div>
      </div>
    </section>
  );
}
