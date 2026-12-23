import assert from "node:assert/strict";
import test from "node:test";
import { introductions } from "../src/data/introductions.ts";
import { validRecord } from "../src/lib/editorial.ts";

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
