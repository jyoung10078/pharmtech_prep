import assert from "node:assert/strict";
import test from "node:test";
import { introductions } from "../src/data/introductions.ts";
import { isReviewed, validRecord } from "../src/lib/editorial.ts";

test("introductory examples have unique reasoning, sources and related modes", () => {
  const entries = Object.entries(introductions);
  assert.equal(entries.length, 5);
  assert.equal(new Set(entries.map(([, item]) => item.example)).size, 5);
  for (const [mode, item] of entries) {
    assert.ok(validRecord(item.review));
    assert.ok(item.example && item.heading && item.lead && item.link);
    assert.notEqual(mode, item.related);
    assert.ok(Object.hasOwn(introductions, item.related));
  }
});

test("approving SIG alone keeps the case example unpublished", () => {
  const examples = structuredClone(introductions);
  Object.assign(examples.sig.review, {
    status: "reviewed", author: "Test author", reviewer: "Test reviewer", reviewedOn: "2025-01-01",
  });
  assert.ok(isReviewed(examples.sig.review));
  assert.equal(isReviewed(examples["case-vignette"].review), false);
});
