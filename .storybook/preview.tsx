import type { Preview } from "@storybook/nextjs-vite";
import localFont from "next/font/local";
import { expect } from "storybook/test";
import "../src/app/globals.css";
import { applyTheme } from "../src/lib/page-theme.ts";
import { pageThemes, type PageTheme } from "../src/lib/theme-colors.ts";
import "./docs.css";
import theme from "./theme.ts";

// Mirrors src/app/layout.tsx, which stories don't render. Geist is loaded from the package's files,
// because its own next/font calls aren't rewritten inside node_modules.
const geistSans = localFont({
  src: "../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "monospace"],
});
const fraunces = localFont({
  src: "../public/fonts/Fraunces-Variable.woff2",
  weight: "100 900",
  variable: "--font-fraunces",
});
document.documentElement.classList.add(geistSans.variable, fraunces.variable, geistMono.variable);
document.body.classList.add("bg-background", "font-sans", "antialiased");

// A link in a paragraph's sentence. Not a label beside a link ("Follow: <icon>") or a list of links.
const inSentence = (el: HTMLElement) =>
  el.matches("a[href]") &&
  el.parentElement?.closest("p") != null &&
  getComputedStyle(el).display === "inline" &&
  [...(el.parentElement?.childNodes ?? [])].some(
    (node) => node !== el && node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
  );

const preview: Preview = {
  // About's page themes, in the toolbar, for any story.
  globalTypes: {
    theme: {
      description: "Page theme",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: Object.entries(pageThemes).map(([value, { label }]) => ({ value, title: label })),
      },
    },
  },
  initialGlobals: { theme: "dark" },
  beforeEach: ({ globals }) => {
    applyTheme(globals.theme as PageTheme);
    return () => applyTheme("dark");
  },
  // Our accessibility rules ask for 44×44px touch targets on mobile; axe stops at WCAG's 24px.
  // Checked in the page as the story leaves it, portals such as the menu included. Runs whenever a
  // phone viewport is active (set by the story or the toolbar), not for any narrow window:
  // Storybook's own canvas can be narrow too.
  afterEach: async ({ globals }) => {
    if (!String(globals.viewport?.value ?? "").startsWith("mobile")) return;
    const targets = document.body.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea, summary, [role='button'], [role='link'], [role='tab'], [role='checkbox'], [role='radio'], [role='switch'], [role='menuitem'], [role='option'], [tabindex]:not([tabindex='-1'])",
    );
    const small = [...targets]
      // WCAG exempts targets inside a sentence; sr-only elements are 1px and not tappable.
      .filter((el) => !inSentence(el))
      .map((el) => ({ el, box: el.getBoundingClientRect() }))
      .filter(({ box }) => box.width > 1 && box.height > 1 && (box.width < 44 || box.height < 44))
      .map(
        ({ el, box }) =>
          `${Math.round(box.width)}×${Math.round(box.height)}px: ${el.outerHTML.slice(0, 120)}`,
      );
    await expect(small, "touch targets smaller than 44×44px").toEqual([]);
  },
  parameters: {
    nextjs: { appDirectory: true },
    docs: { theme },
    // Wiring rather than something to try out.
    controls: { exclude: ["asChild", "className"] },
    a11y: {
      test: "error",
      // axe leaves its WCAG 2.2 AA target-size check (24px) off by default.
      options: { rules: { "target-size": { enabled: true } } },
    },
  },
};

export default preview;
