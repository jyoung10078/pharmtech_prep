import assert from "node:assert/strict";
import test from "node:test";
import { publicPaths } from "../src/lib/public-paths.ts";

const paths = ["/about", "/editorial-policy", "/contact"];
test("editorial pages appear in the sitemap path list", () => {
  for (const path of paths) assert.ok(publicPaths.includes(path));
});

const base = process.env.SEO_TEST_URL;
test("editorial pages have distinct canonical and social metadata", { skip: !base }, async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const path of paths) {
    const response = await fetch(new URL(path, base), { redirect: "manual" });
    assert.equal(response.status, 200);
    const html = await response.text();
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).pathname, path);
    assert.ok(html.includes(`property="og:url" content="${canonical}"`));
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description);
    titles.add(title);
    descriptions.add(description);
  }
  assert.equal(titles.size, paths.length);
  assert.equal(descriptions.size, paths.length);
});
