import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type OutLinkProps = ComponentProps<"a"> & { href: string };

// A link that leaves the page, to another site or a file. Opens in a new tab and tells screen readers
// so. An email address opens the mail app instead, so it needs no tab.
export function OutLink({
  href,
  className,
  "aria-label": label,
  children,
  ...props
}: OutLinkProps) {
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={className} aria-label={label} {...props}>
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cn("relative", className)}
      aria-label={label && `${label} (opens in a new tab)`}
      {...props}
    >
      {children}
      {!label && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
