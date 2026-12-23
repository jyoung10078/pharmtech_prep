import test from "node:test";
import assert from "node:assert/strict";

const base = process.env.SEO_TEST_URL;
test("robots, sitemap and public canonical URLs agree", { skip: !base }, async () => {
  const get = async path => {
    const response = await fetch(new URL(path, base), { redirect: "manual" });
    assert.equal(response.status, 200, path);
    return response.text();
  };
  const robots = await get("/robots.txt");
  assert.match(robots, /Allow: \/\s/);
  const origin = new URL(robots.match(/Sitemap: (\S+)\/sitemap.xml/)[1]).origin;
  const xml = await get("/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    const { pathname } = new URL(url);
    assert.equal(url, origin + pathname);
    const html = await get(pathname);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).href, url);
  }
  for (const path of ["/", "/study", "/study/math", "/study/pharmacology", "/study/sig", "/study/federal-law", "/study/case-vignette"]) {
    assert.ok(urls.includes(origin + path));
  }
  const html = await get("/study/math?resume=test&item=demo");
  assert.ok(html.includes(`rel="canonical" href="${origin}/study/math"`));
  for (const path of ["/admin", "/dashboard", "/profile", "/progress", "/settings", "/sign-in", "/sign-up", "/forgot-password", "/reset-password"]) {
    assert.ok(!urls.includes(origin + path));
    const response = await fetch(new URL(path, base), { redirect: "manual" });
    if (response.ok) assert.match(await response.text(), /name="robots" content="[^"]*noindex/, path);
  }
});
