import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { pageThemes, type PageTheme } from "@/lib/theme-colors";
import { THEME_KEY } from "@/lib/theme-script";

// The page theme of About: Nightframe's `data-theme` on <html>, kept for the visit. Pages without a
// ThemeScope stay on the first one, "dark".

const DEFAULT: PageTheme = "dark";
const listeners = new Set<() => void>();

const isTheme = (value: string | null | undefined): value is PageTheme =>
  value != null && Object.hasOwn(pageThemes, value);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function read(): PageTheme {
  const { theme } = document.documentElement.dataset;
  return isTheme(theme) ? theme : DEFAULT;
}

export const usePageTheme = () => useSyncExternalStore(subscribe, read, () => DEFAULT);

export function applyTheme(theme: PageTheme) {
  if (theme === read()) return;
  if (theme === DEFAULT) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  for (const listener of listeners) listener();
}

// Storage can be blocked. Then the choice lasts until the page is left.
export function storedTheme(): PageTheme {
  try {
    const theme = sessionStorage.getItem(THEME_KEY);
    return isTheme(theme) ? theme : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

/** Changes the theme with a fade of the whole page, art included. The timing is in globals.css. */
export function chooseTheme(theme: PageTheme) {
  try {
    sessionStorage.setItem(THEME_KEY, theme);
  } catch {}
  const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (theme === read()) return;
  if (isStill || !document.startViewTransition) applyTheme(theme);
  else document.startViewTransition(() => flushSync(() => applyTheme(theme)));
}
