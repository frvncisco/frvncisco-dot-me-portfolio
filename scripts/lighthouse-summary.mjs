// Prints the Lighthouse reports as Markdown, for the CI job summary.
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"];
const METRICS = {
  LCP: "largest-contentful-paint",
  TBT: "total-blocking-time",
  CLS: "cumulative-layout-shift",
};
const FORMS = ["mobile", "desktop"];

/** `runs` is one `{ form, url, report }` for each page and form factor. */
export function summarize(runs) {
  if (runs.length === 0)
    return "## Lighthouse\n\nNo reports. The run stopped before it wrote any.\n";

  const score = (report, id) => {
    const value = report.categories[id]?.score;
    return value == null ? "–" : String(Math.round(value * 100));
  };
  const rows = runs.map(({ form, url, report }) => {
    const cells = [
      new URL(url).pathname,
      form,
      ...CATEGORIES.map((id) => score(report, id)),
      ...Object.values(METRICS).map((id) => report.audits[id]?.displayValue ?? "–"),
    ];
    return `| ${cells.join(" | ")} |`;
  });

  // Only what cost points, in a category that lost some. Unweighted hints repeat on every page.
  const findings = runs.flatMap(({ form, url, report }) => {
    const low = CATEGORIES.map((id) => report.categories[id])
      .filter((category) => category && category.score < 1)
      .flatMap((category) => category.auditRefs)
      .filter(({ weight }) => weight > 0)
      .map(({ id }) => report.audits[id])
      // A check that failed to run has no score, which is not a pass.
      .filter((a) => a && (a.scoreDisplayMode === "error" || (a.score ?? 1) < 1))
      .map((a) => {
        const detail =
          a.scoreDisplayMode === "error" ? `did not run: ${a.errorMessage}` : a.displayValue;
        return `- ${a.title}${detail ? ` (${detail})` : ""}`;
      });
    return low.length ? [`### ${new URL(url).pathname}, ${form}\n\n${low.join("\n")}`] : [];
  });

  // A form that stopped while collecting writes no reports, and must not read as a clean one.
  const missing = FORMS.filter((form) => !runs.some((run) => run.form === form));

  const head = ["Page", "Form", "Performance", "Accessibility", "Best practices", "SEO"];
  const columns = [...head, ...Object.keys(METRICS)];
  return [
    "## Lighthouse",
    ...missing.map((form) => `**No ${form} reports.** That run stopped before it wrote any.`),
    `| ${columns.join(" | ")} |\n|${" --- |".repeat(columns.length)}\n${rows.join("\n")}`,
    findings.length ? findings.join("\n\n") : "No findings.",
    "The full reports are in the `lighthouse-reports` artifact of this run.",
  ]
    .join("\n\n")
    .concat("\n");
}

function readRuns(form) {
  const manifest = `lighthouse-reports/${form}/manifest.json`;
  if (!existsSync(manifest)) return [];
  return JSON.parse(readFileSync(manifest, "utf8"))
    .filter((run) => run.isRepresentativeRun)
    .map((run) => ({ form, url: run.url, report: JSON.parse(readFileSync(run.jsonPath, "utf8")) }));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(summarize(FORMS.flatMap(readRuns)));
}
