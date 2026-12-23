import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// The outline is an inset ring, so every variant has the same box. High-contrast mode drops shadows,
// so it gets a real border there. Heights are minimums: zoomed text must not be clipped.
const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center rounded-md py-1 transition-[background-color,color,translate] not-disabled:active:translate-y-px disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-disabled-foreground aria-busy:cursor-progress motion-reduce:transition-none forced-colors:border forced-colors:border-[ButtonText] forced-colors:disabled:border-[GrayText] pointer-coarse:min-h-(--control-touch)",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground not-disabled:hover:bg-primary-hover forced-colors:border-2",
        secondary:
          "text-foreground not-disabled:inset-ring not-disabled:inset-ring-border not-disabled:hover:bg-muted",
        ghost:
          "text-muted-foreground not-disabled:hover:bg-surface-2 not-disabled:hover:text-foreground",
      },
      size: {
        sm: "min-h-(--control-sm) gap-2 px-3 text-button-sm",
        md: "min-h-(--control-md) gap-2 px-4 text-button-sm",
        lg: "min-h-(--control-lg) gap-3 px-5 text-button pointer-coarse:min-h-(--control-lg)",
        icon: "size-(--control-md) p-0 pointer-coarse:size-(--control-touch)",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  },
);

type ButtonProps = Omit<ComponentProps<"button">, "disabled"> &
  VariantProps<typeof buttonVariants> & {
    /** Adds the trailing arrow. Don't type one into the label. */
    arrow?: boolean;
  } & (
    | {
        asChild?: false;
        disabled?: boolean;
        /** Shows a spinner and disables the button. Keep the label. */
        loading?: boolean;
      }
    // A link can't be disabled, so a link that isn't ready must be a real button until it is.
    | { asChild: true; disabled?: never; loading?: never }
  );

function Button({
  className,
  variant,
  size,
  asChild = false,
  arrow = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...(!asChild && { type: "button", disabled: disabled || loading })}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-(--spinner-size) animate-spin rounded-full border-2 border-current border-r-transparent [animation-duration:700ms] motion-reduce:animate-none"
        />
      )}
      <Slottable>{children}</Slottable>
      {arrow && (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 12"
          width={16}
          height={12}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 overflow-visible"
        >
          <path d="M0 6H16M10.857 0 16 6 10.857 12" />
        </svg>
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
