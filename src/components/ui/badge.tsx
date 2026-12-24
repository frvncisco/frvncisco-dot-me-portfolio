import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// Status tones are only for a real status, and always with a word: color alone never carries it.
const badgeVariants = cva(
  "inline-flex min-h-(--tag-height) items-center gap-1 rounded-sm px-2 py-0.5 text-small forced-colors:border forced-colors:border-[ButtonText]",
  {
    variants: {
      tone: {
        neutral: "px-0 text-muted-foreground forced-colors:border-0",
        accent: "bg-accent-subtle text-accent-text",
        success: "bg-success-subtle text-success",
        warning: "bg-warning-subtle text-warning",
        danger: "bg-danger-subtle text-danger",
        info: "bg-info-subtle text-info",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { Badge, badgeVariants };
