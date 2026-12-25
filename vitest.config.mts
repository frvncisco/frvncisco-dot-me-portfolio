import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import path from "node:path";
import { defineConfig } from "vitest/config";

// Only runs stories. The unit tests stay on Node's runner (`pnpm test`).
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        // Vite finds this one late, and its reload then breaks the first run on a fresh checkout.
        optimizeDeps: { include: ["react-dom"] },
        plugins: [storybookTest({ configDir: path.join(import.meta.dirname, ".storybook") })],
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
