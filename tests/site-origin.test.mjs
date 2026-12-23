import test from "node:test";
import assert from "node:assert/strict";

test("metadata origins support local development and enforce hosted HTTPS", async () => {
  let id = 0;
  async function origin(site, vercel = "", mode = "development") {
    Object.assign(process.env, { SITE_URL: site, VERCEL_ENV: vercel, NODE_ENV: mode });
    return (await import(`../src/lib/site.ts?case=${id++}`)).siteOrigin;
  }
  for (const host of ["localhost", "127.0.0.1", "[::1]"]) {
    const local = `http://${host}:3000`;
    assert.equal(await origin(local), local);
    await assert.rejects(origin(local, "", "production"), /SITE_URL/);
    for (const env of ["preview", "production"]) {
      await assert.rejects(origin(local, env), /SITE_URL/);
    }
  }
  for (const invalid of ["http://example.org", "http://localhost.example.org", "https://user@example.org", "https://example.org/path"]) {
    await assert.rejects(origin(invalid), /SITE_URL/);
  }
  assert.equal(await origin("", "preview"), "https://study-buddy-pharmtech.vercel.app");
  assert.equal(await origin("https://example.org/", "production"), "https://example.org");
});
