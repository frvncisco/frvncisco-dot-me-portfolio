import { pageThemes } from "@/lib/theme-colors";

export const THEME_KEY = "page-theme";
const [, ...others] = Object.keys(pageThemes);

// Runs in <head>, before the first paint, so a reload of About doesn't show the first theme for a
// moment. After that, lib/page-theme.ts takes over.
export const themeScript = `try{const t=sessionStorage.getItem("${THEME_KEY}");if(location.pathname==="/about"&&${JSON.stringify(others)}.includes(t))document.documentElement.dataset.theme=t}catch{}`;
