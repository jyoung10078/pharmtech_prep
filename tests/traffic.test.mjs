import test from "node:test";
import assert from "node:assert/strict";
import { source, pages } from "../src/lib/traffic.ts";

test("source classification keeps no URL details", () => {
  const origin = "https://example.org";
  for (const [value, expected] of [
    ["", "direct"],
    ["invalid", "direct"],
    [origin + "/profile?secret=123", "internal"],
    ["https://www.google.com/search?q=secret", "search"],
    ["https://www.reddit.com/r/example", "social"],
    ["https://someone.example/?email=private", "external"],
  ])
    assert.equal(source(value, origin), expected);
});

test("traffic paths exclude account recovery, operations, and arbitrary values", () => {
  for (const path of [
    "/admin",
    "/auth/callback",
    "/forgot-password",
    "/reset-password",
    "/study?email=private",
    "/unknown",
  ]) {
    assert.equal(pages.includes(path), false);
  }
  assert(pages.includes("/study/pharmacology"));
});
