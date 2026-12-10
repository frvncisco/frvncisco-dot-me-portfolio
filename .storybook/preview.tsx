import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview } from "@storybook/nextjs-vite";
import localFont from "next/font/local";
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
  decorators: [withThemeByClassName({ themes: { dark: "dark", light: "" }, defaultTheme: "dark" })],
  parameters: {
    nextjs: { appDirectory: true },
    // Accessibility violations fail the story tests.
    a11y: { test: "error" },
  },
};

export default preview;
