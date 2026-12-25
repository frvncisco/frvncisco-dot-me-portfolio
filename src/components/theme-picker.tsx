"use client";

import { chooseTheme, usePageTheme } from "@/lib/page-theme";
import { pageThemes, type PageTheme } from "@/lib/theme-colors";
import { cn } from "@/lib/utils";

// Full class names, so Tailwind can see them.
const DOTS: Record<PageTheme, string> = {
  dark: "bg-dusk-lavender",
  rose: "bg-dusk-rose",
  amber: "bg-dusk-amber",
  indigo: "bg-dusk-indigo",
};
const THEMES = Object.keys(pageThemes) as PageTheme[];

// Changes the color of the whole page. The page also needs a <ThemeScope>.
export function ThemePicker({ className }: { className?: string }) {
  const current = usePageTheme();
  return (
    <div
      role="group"
      aria-label="Page theme"
      className={cn(
        "flex w-fit gap-1 rounded-md bg-bg-deep p-1 @max-[14rem]:flex-wrap forced-colors:border",
        className,
      )}
    >
      {THEMES.map((theme) => (
        <button
          key={theme}
          type="button"
          aria-pressed={theme === current}
          onClick={() => chooseTheme(theme)}
          className="group flex min-h-13 min-w-15 cursor-pointer flex-col items-center justify-center gap-1 rounded-sm px-2 text-button-sm transition-colors hover:bg-surface-2 aria-pressed:bg-tint aria-pressed:text-primary-foreground motion-reduce:transition-none md:min-h-(--control-touch) md:flex-row md:gap-2 md:pr-4 md:pl-3 @max-[21rem]:min-w-(--control-touch) @max-[21rem]:px-1 @max-[14rem]:min-h-(--control-touch) @max-[14rem]:grow @max-[14rem]:py-1 forced-colors:aria-pressed:outline-2 forced-colors:aria-pressed:-outline-offset-2 forced-colors:aria-pressed:outline-[Highlight]"
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-3 rounded-full group-aria-pressed:bg-primary-foreground forced-colors:forced-color-adjust-none",
              DOTS[theme],
            )}
          />
          {pageThemes[theme].label}
        </button>
      ))}
    </div>
  );
}
