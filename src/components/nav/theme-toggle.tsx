"use client";

import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { MouseEvent } from "react";

export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme();

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";

    // The colors must be in place when the view transition captures the new page, so set them
    // here rather than waiting for next-themes. Element transitions are off for the swap, so
    // everything changes at once and the cross-fade is the only motion.
    const apply = () => {
      root.classList.add("theme-switching");
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      void getComputedStyle(document.body).color; // apply the styles before transitions return
      root.classList.remove("theme-switching");
      setTheme(next);
    };

    if (!("startViewTransition" in document)) return apply();

    // The page ignores the pointer during a view transition, so :hover would drop and then replay.
    // Hold the hover look until the mouse next moves: browsers don't all restore :hover before then.
    const hovered = window.matchMedia("(hover: hover)").matches && button.matches(":hover");
    if (hovered) button.dataset.held = "";
    const release = () => delete button.dataset.held;
    const transition = document.startViewTransition(apply);
    transition.finished.finally(() =>
      document.addEventListener("pointermove", release, { once: true }),
    );
  };

  // Both icons and labels are rendered and CSS picks one: the server can't know the saved theme.
  return (
    <button
      type="button"
      onClick={toggle}
      data-theme-toggle
      className={cn("group cursor-pointer data-held:bg-background", className)}
    >
      <Sun
        aria-hidden
        size={20}
        absoluteStrokeWidth // 2px lines, as drawn in Penpot
        className="hidden transition-[rotate] duration-500 ease-[ease-in-out] motion-safe:group-hover:rotate-180 motion-safe:group-focus-visible:rotate-180 motion-safe:group-data-held:rotate-180 dark:block"
      />
      <Moon
        aria-hidden
        size={20}
        absoluteStrokeWidth // 2px lines, as drawn in Penpot
        className="motion-safe:group-hover:animate-rock motion-safe:group-focus-visible:animate-rock motion-safe:group-data-held:animate-rock dark:hidden"
      />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
