import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview } from "@storybook/nextjs-vite";
import localFont from "next/font/local";
import { expect } from "storybook/test";
import "../src/app/globals.css";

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

const preview: Preview = {
  // Our accessibility rules ask for 44×44px touch targets on mobile (below md, 768px); axe stops at
  // WCAG's 24px. Checked in the page as the story leaves it, portals such as the menu included.
  afterEach: async () => {
    if (window.innerWidth >= 768) return;
    const targets = document.body.querySelectorAll<HTMLElement>(
      "a, button, input, select, textarea, [role='button']",
    );
    const small = [...targets]
      // Links inside a sentence are exempt; sr-only elements are 1px and not tappable.
      .filter((el) => getComputedStyle(el).display !== "inline")
      .map((el) => ({ el, box: el.getBoundingClientRect() }))
      .filter(({ box }) => box.width > 1 && box.height > 1 && (box.width < 44 || box.height < 44))
      .map(
        ({ el, box }) =>
          `${Math.round(box.width)}×${Math.round(box.height)}px: ${el.outerHTML.slice(0, 120)}`,
      );
    await expect(small, "touch targets smaller than 44×44px").toEqual([]);
  },
  // `pnpm test:stories` runs every story once per theme (see vitest.config.mts); otherwise dark.
  initialGlobals: { theme: process.env.STORY_THEME ?? "dark" },
  decorators: [withThemeByClassName({ themes: { dark: "dark", light: "" }, defaultTheme: "dark" })],
  parameters: {
    nextjs: { appDirectory: true },
    a11y: {
      // Accessibility violations fail the story tests.
      test: "error",
      // axe leaves its WCAG 2.2 AA target-size check (24px) off by default.
      options: { rules: { "target-size": { enabled: true } } },
    },
  },
};

export default preview;
