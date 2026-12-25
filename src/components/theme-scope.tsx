"use client";

import { useLayoutEffect } from "react";
import { applyTheme, storedTheme } from "@/lib/page-theme";

// Put this on a page that can change color. It brings back the theme chosen earlier in the visit,
// and takes it off again when the visitor goes to another page.
export function ThemeScope() {
  useLayoutEffect(() => {
    applyTheme(storedTheme());
    return () => applyTheme("dark");
  }, []);
  return null;
}
