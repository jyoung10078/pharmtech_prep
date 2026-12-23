import assert from "node:assert/strict";
import test from "node:test";
import { serializeJsonLd } from "../src/lib/json-ld.ts";

test("JSON-LD preserves special characters without closing its script", () => {
  const input = { name: '</script><b>"&' };
  const output = serializeJsonLd(input);
  assert.ok(!output.includes("<"));
  assert.deepEqual(JSON.parse(output), input);
});

const base = process.env.SEO_TEST_URL;
test("rendered schema agrees with visible breadcrumbs and canonical pages", { skip: !base }, async () => {
  for (const path of ["/", "/study", "/study/math", "/study/pharmacology", "/study/sig", "/study/federal-law", "/study/case-vignette"]) {
    const html = await (await fetch(new URL(path + "?resume=test&item=demo", base))).text();
    const json = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    const canonical = new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]);
    assert.equal(json["@context"], "https://schema.org");
    if (path === "/") {
      assert.equal(json["@type"], "WebSite");
      assert.equal(json.url, canonical.href);
      assert.equal(json["@id"], canonical.href + "#website");
      assert.ok(html.includes(">" + json.name + "</a>"));
      continue;
    }
    assert.equal(json["@type"], "BreadcrumbList");
    assert.equal(json.itemListElement.at(-1).item, canonical.href);
    const nav = html.match(/aria-label="Breadcrumb">(.*?)<\/nav>/)[1];
    const links = [...nav.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
    assert.deepEqual(links.map(match => match[1]), [...new Set(["/", "/study", path])]);
    assert.deepEqual(json.itemListElement, links.map(([, href, name], index) => ({
      "@type": "ListItem", position: index + 1, name, item: new URL(href, canonical).href,
    })));
  }
});
