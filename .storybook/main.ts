import type { StorybookConfig } from "@storybook/nextjs-vite";
import remarkGfm from "remark-gfm";
import { FEATURE_FLAGS } from "../src/lib/flags.ts";

// flags.ts reads FEATURE_<KEY>; src/lib/flags.test.ts enforces that naming.
const flagsOn = Object.fromEntries(
  Object.keys(FEATURE_FLAGS).map((key) => [`process.env.FEATURE_${key.toUpperCase()}`, '"true"']),
);

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
  addons: [
    {
      name: "@storybook/addon-docs",
      // Markdown tables in docs pages need GFM.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
  ],
  // The sidebar's order.
  storySorts: [
    {
      method: "alphabetical",
      order: ["Introduction", "Assets", "UI", "Layout", "Sections", "Patterns"],
    },
  ],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
  core: { disableTelemetry: true },
  // Every flagged page is on, so the navbar shows all its links.
  viteFinal: (vite) => ({
    ...vite,
    define: { ...vite.define, ...flagsOn },
  }),
};

export default config;
