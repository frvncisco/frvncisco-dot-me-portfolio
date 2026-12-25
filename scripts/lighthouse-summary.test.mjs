import assert from "node:assert/strict";
import test from "node:test";
import { summarize } from "./lighthouse-summary.mjs";

const audit = (title, score, displayValue) => ({ title, score, displayValue });
const report = (score) => ({
  categories: {
    performance: {
      score,
      auditRefs: [
        { id: "total-blocking-time", weight: 30 },
        { id: "hint", weight: 0 },
      ],
    },
  },
  audits: {
    "total-blocking-time": audit("Total Blocking Time", 0.96, "130 ms"),
    hint: audit("Only a hint", 0, undefined),
  },
});
const run = (form, score) => ({ form, url: "http://localhost:3100/work", report: report(score) });

test("lists what cost points, even when it scored above 0.9", () => {
  const text = summarize([run("mobile", 0.99)]);
  assert.match(text, /\| \/work \| mobile \| 99 \| – \| – \| – \| – \| 130 ms \| – \|/);
  assert.match(text, /### \/work, mobile\n\n- Total Blocking Time \(130 ms\)/);
  assert.doesNotMatch(text, /Only a hint/);
});

test("has no findings for a category at 100", () => {
  assert.match(summarize([run("mobile", 1)]), /No findings/);
});

test("lists a check that failed to run", () => {
  const broken = run("mobile", null);
  broken.report.audits["total-blocking-time"] = {
    title: "Total Blocking Time",
    score: null,
    scoreDisplayMode: "error",
    errorMessage: "NO_LCP",
  };
  assert.match(summarize([broken]), /- Total Blocking Time \(did not run: NO_LCP\)/);
});

test("names a form factor that has no reports", () => {
  const text = summarize([run("desktop", 1)]);
  assert.match(text, /No mobile reports/);
  assert.doesNotMatch(text, /No desktop reports/);
});

test("says so when there are no reports", () => {
  assert.match(summarize([]), /No reports/);
});
