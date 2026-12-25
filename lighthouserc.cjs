// Lighthouse CI (`pnpm lighthouse`). It audits a build already in .next, served by `next start`.
// Build it without VERCEL_ENV, or the launch lock serves the holding page on every path.
// LIGHTHOUSE_PRESET=desktop switches from Lighthouse's default, an emulated phone.
const form = process.env.LIGHTHOUSE_PRESET === "desktop" ? "desktop" : "mobile";
// Different on each run: if the port is taken, Lighthouse CI scores whatever answers there.
const port = 20000 + (process.pid % 20000);

module.exports = {
  ci: {
    collect: {
      startServerCommand: `node node_modules/next/dist/bin/next start -p ${port}`,
      startServerReadyPattern: "Ready in",
      url: ["/", "/about", "/work"].map((path) => `http://localhost:${port}${path}`),
      // Scores vary between runs, so each page is measured three times.
      numberOfRuns: 3,
      settings: form === "desktop" ? { preset: "desktop" } : {},
    },
    assert: {
      assertions: {
        "categories:accessibility": ["error", { minScore: 1 }],
        "categories:best-practices": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.9 }],
        // A warning only: shared CI runners are too uneven to fail a build on speed.
        "categories:performance": ["warn", { minScore: 0.9 }],
      },
    },
    // Reports stay on disk. LHCI's public storage would publish them.
    upload: { target: "filesystem", outputDir: `lighthouse-reports/${form}` },
  },
};
