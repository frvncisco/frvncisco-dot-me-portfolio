// Probes the production build in .next with a real `next start`, because the lock's promise
// ("no page leaves the server") can't be read from the routes manifest: it holds the rewrite's
// destination even if its source pattern matches nothing.
// Usage: node scripts/check-lock.mjs locked|launched (after building in that state).
import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:net";

const mode = process.argv[2];
if (mode !== "locked" && mode !== "launched") {
  console.error("usage: node scripts/check-lock.mjs locked|launched");
  process.exit(2);
}

const port = await new Promise((resolve) => {
  const probe = createServer();
  probe.listen(0, () => {
    const { port } = probe.address();
    probe.close(() => resolve(port));
  });
});
const base = `http://localhost:${port}`;
// Not .bin/next: that is a shell wrapper, and killing it can leave the server running.
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", `${port}`],
  {
    stdio: "ignore",
    // The launched build has the page flag off, and /writings reads its flag per request, so a
    // .env.local must not turn it on here.
    env: { ...process.env, FEATURE_BLOG: "false" },
  },
);

const failures = [];
const expect = (ok, what) => {
  if (!ok) failures.push(what);
};
const get = async (path, headers) => {
  const res = await fetch(base + path, { redirect: "manual", headers });
  return { res, body: await res.text() };
};

try {
  for (let tries = 0; ; tries++) {
    try {
      await fetch(base);
      break;
    } catch {
      if (tries >= 60) throw new Error("the server did not start within 30s");
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  const robots = (await get("/robots.txt")).body;
  const sitemap = (await get("/sitemap.xml")).body;

  const holdingPage = readFileSync("public/coming-soon.html", "utf8");

  if (mode === "locked") {
    // Pages, a gated page, a missing page, the OG image, Next's own files and an RSC request.
    for (const path of [
      "/",
      "/about",
      "/work",
      "/writings",
      "/opengraph-image",
      "/nope",
      "/fonts/nope",
      "/robots.txtx",
      "/_next/static/x.js",
    ]) {
      const { res, body } = await get(path);
      expect(res.status === 200 && body === holdingPage, `${path} should serve the holding page`);
    }
    const rsc = await get("/about", { RSC: "1" });
    expect(rsc.body === holdingPage, "/about as an RSC request should serve the holding page");
    const about = await get("/about");
    expect(
      (about.res.headers.get("x-robots-tag") ?? "").includes("noindex"),
      "responses should carry X-Robots-Tag: noindex",
    );
    expect(robots.includes("Disallow: /"), "robots.txt should disallow everything");
    expect(!sitemap.includes("<loc>"), "sitemap.xml should list nothing");
    expect(
      (await get("/coming-soon.html")).res.status === 200,
      "/coming-soon.html should be served",
    );
    expect(
      (await get("/fonts/Fraunces-Variable.woff2")).res.status === 200,
      "the holding page's font should be served",
    );
  } else {
    const about = await get("/about");
    expect(
      about.res.status === 200 && about.body.includes("<title>About"),
      "/about should be the real page",
    );
    expect((await get("/")).body !== holdingPage, "/ should not be the holding page");
    // A page with its own openGraph must still carry the shared parts of the share card.
    for (const path of ["/about", "/work"]) {
      const { res, body } = await get(path);
      expect(res.status === 200, `${path} should be served`);
      for (const tag of ["og:image", "og:image:alt", "og:image:width", "og:url", "og:site_name"]) {
        expect(body.includes(`property="${tag}"`), `${path} should have ${tag}`);
      }
    }
    const holding = await get("/coming-soon.html");
    expect(
      [307, 308].includes(holding.res.status) && holding.res.headers.get("location") === "/",
      "/coming-soon.html should redirect to /",
    );
    expect(!about.res.headers.get("x-robots-tag"), "responses should not carry X-Robots-Tag");
    expect(robots.includes("Allow: /"), "robots.txt should allow crawling");
    expect(sitemap.includes("<loc>"), "sitemap.xml should list pages");
    expect(!/\/writings\b/.test(sitemap), "sitemap.xml should not list hidden pages");
    expect((await get("/work")).body.includes("Coming soon"), "/work should say Coming soon");
    const post = `/writings/${readdirSync("content")[0].replace(/\.mdx$/, "")}`;
    for (const path of [
      "/writings",
      "/writings/opengraph-image",
      post,
      `${post}/opengraph-image`,
    ]) {
      expect((await get(path)).res.status === 404, `${path} should be hidden`);
    }
    const title = readFileSync(`content/${readdirSync("content")[0]}`, "utf8").match(
      /^title:\s*["']?(.+?)["']?\s*$/m,
    )[1];
    expect(!(await get(post)).body.includes(title), `${post} should not leak its title`);
  }
} catch (error) {
  failures.push(error.message);
} finally {
  server.kill();
}

if (failures.length > 0) {
  console.error(`check-lock (${mode}) failed:\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(`check-lock (${mode}): ok`);
