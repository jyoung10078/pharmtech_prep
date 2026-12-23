import test from "node:test";
import assert from "node:assert/strict";

const base = process.env.SEO_TEST_URL;
test("each public page has unique branded metadata", { skip: !base }, async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const path of ["/", "/study", "/study/math", "/study/sig", "/study/federal-law", "/study/pharmacology", "/study/case-vignette"]) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200);
    const html = await response.text();
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(description);
    assert.equal(title?.split("Study Buddy").length, 2);
    titles.add(title);
    descriptions.add(description);
    for (const key of ["og", "twitter"]) {
      assert.ok(html.includes(`"${key}:title" content="${title}"`));
      assert.ok(html.includes(`"${key}:description" content="${description}"`));
      assert.match(html, new RegExp(`"${key}:image" content="https?://[^"]+/study-buddy.png"`));
    }
  }
  assert.equal(titles.size, 7);
  assert.equal(descriptions.size, 7);
});
