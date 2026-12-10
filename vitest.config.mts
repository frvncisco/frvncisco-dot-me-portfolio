import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import path from "node:path";
import { defineConfig } from "vitest/config";

// Only runs stories. The unit tests stay on Node's runner (`pnpm test`).
// One project, run once per theme by `pnpm test:stories` (STORY_THEME=light for the second run):
// Storybook's own runner names every project it starts alike, so two projects here would break it.
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [storybookTest({ configDir: path.join(import.meta.dirname, ".storybook") })],
        define: { "process.env.STORY_THEME": JSON.stringify(process.env.STORY_THEME ?? "dark") },
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            // Reduced motion, so BlurFade content is visible when accessibility is checked.
            provider: playwright({ contextOptions: { reducedMotion: "reduce" } }),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
