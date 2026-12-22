import assert from "node:assert/strict";
import { test } from "node:test";
import { isLocked, isProduction, resolveSiteUrl } from "./site-env.ts";

const FALLBACK = "https://example.com";

test("SITE_URL wins, even on a preview", () => {
  const env = {
    SITE_URL: "https://prod.vercel.app",
    VERCEL_ENV: "preview",
    VERCEL_URL: "x.vercel.app",
  };
  assert.equal(resolveSiteUrl(env, FALLBACK), "https://prod.vercel.app");
});

test("a blank SITE_URL is ignored", () => {
  assert.equal(resolveSiteUrl({ SITE_URL: "  " }, FALLBACK), FALLBACK);
});

test("a preview uses its branch URL, then its deployment URL", () => {
  const preview = { VERCEL_ENV: "preview" };
  assert.equal(
    resolveSiteUrl(
      { ...preview, VERCEL_BRANCH_URL: "b.vercel.app", VERCEL_URL: "d.vercel.app" },
      FALLBACK,
    ),
    "https://b.vercel.app",
  );
  assert.equal(
    resolveSiteUrl({ ...preview, VERCEL_URL: "d.vercel.app" }, FALLBACK),
    "https://d.vercel.app",
  );
});

test("an empty branch URL falls through to the deployment URL", () => {
  const env = { VERCEL_ENV: "preview", VERCEL_BRANCH_URL: "", VERCEL_URL: "d.vercel.app" };
  assert.equal(resolveSiteUrl(env, FALLBACK), "https://d.vercel.app");
});

test("a preview without a host falls back", () => {
  assert.equal(resolveSiteUrl({ VERCEL_ENV: "preview" }, FALLBACK), FALLBACK);
});

test("production ignores the deployment URL and uses the fallback", () => {
  assert.equal(
    resolveSiteUrl({ VERCEL_ENV: "production", VERCEL_URL: "d.vercel.app" }, FALLBACK),
    FALLBACK,
  );
});

test("next dev uses localhost", () => {
  assert.equal(resolveSiteUrl({ NODE_ENV: "development" }, FALLBACK), "http://localhost:3000");
});

test("a bad SITE_URL fails loudly instead of building broken links", () => {
  assert.throws(() => resolveSiteUrl({ SITE_URL: "ftp://x.com" }, FALLBACK), /http or https/);
});

test("on Vercel only the production environment is crawlable", () => {
  assert.equal(isProduction({ VERCEL_ENV: "production", NODE_ENV: "production" }), true);
  assert.equal(isProduction({ VERCEL_ENV: "preview", NODE_ENV: "production" }), false);
});

test("off Vercel a production build is crawlable and next dev is not", () => {
  assert.equal(isProduction({ NODE_ENV: "production" }), true);
  assert.equal(isProduction({ NODE_ENV: "development" }), false);
});

test("Vercel production is locked until the site launches", () => {
  assert.equal(isLocked({ VERCEL_ENV: "production" }, false), true);
  assert.equal(isLocked({ VERCEL_ENV: "production" }, true), false);
});

test("nothing but Vercel production is ever locked", () => {
  assert.equal(isLocked({ VERCEL_ENV: "preview" }, false), false);
  assert.equal(isLocked({ VERCEL_ENV: "development" }, false), false);
  assert.equal(isLocked({ NODE_ENV: "production" }, false), false); // self-hosted or CI build
  assert.equal(isLocked({}, false), false);
});
