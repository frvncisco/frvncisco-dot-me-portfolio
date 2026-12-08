import { cn } from "@/lib/utils";

// Page padding inside the shell's column: Penpot's --cell-x and --cell-y (20/32px, 32/48px from md).
// The shell sets the width, so this adds none of its own.
export function Container({
  as: Comp = "div",
  className,
  ...props
}: React.ComponentProps<"div"> & { as?: "div" | "main" }) {
  return <Comp className={cn("w-full px-5 py-8 md:px-8 md:py-12", className)} {...props} />;
}
