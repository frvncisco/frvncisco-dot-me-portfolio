"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

// Always opens a page from the top, and marks the current one. How that looks is up to the caller (aria-[current=page]: classes).
export function NavLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const isCurrent = pathname === href;
  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      // Next stays where it is when a link leads to the page it is on.
      onNavigate={() => {
        if (isCurrent) window.scrollTo(0, 0);
      }}
      {...props}
    />
  );
}
