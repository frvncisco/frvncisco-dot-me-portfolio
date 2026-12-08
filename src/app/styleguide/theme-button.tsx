"use client";

import { useTheme } from "next-themes";

// Temporary, until the navbar's theme toggle exists. The label is swapped with CSS because the
// server can't know the saved theme.
export function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="rounded-lg bg-primary px-4 py-3 text-button text-primary-foreground transition-opacity hover:opacity-90"
    >
      <span className="dark:hidden">Switch to dark theme</span>
      <span className="hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
