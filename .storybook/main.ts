import type { StorybookConfig } from "@storybook/nextjs-vite";
import { FEATURE_FLAGS } from "../src/lib/flags.ts";

// flags.ts reads FEATURE_<KEY>; src/lib/flags.test.ts enforces that naming.
const flagsOn = Object.fromEntries(
  Object.keys(FEATURE_FLAGS).map((key) => [`process.env.FEATURE_${key.toUpperCase()}`, '"true"']),
);

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-themes", "@storybook/addon-vitest"],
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
