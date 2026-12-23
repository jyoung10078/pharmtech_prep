import test from "node:test";
import assert from "node:assert/strict";
import { isReviewed, validRecord } from "../src/lib/editorial.ts";
import { sources } from "../src/data/sources.ts";

test("five pilot sources are present and consistent", () => {
  for (const id of ["mg-to-mcg", "pharm-001", "sig-009", "cv-008", "dea-schedule-i-vs-ii"])
    assert.ok(validRecord(sources[id]), id);
  for (const record of Object.values(sources)) assert.ok(validRecord(record));
});

test("only complete reviews qualify for a badge", () => {
  const pending = { ...sources["sig-009"], status: "pending", reviewer: null, reviewedOn: null };
  const reviewed = { ...pending, status: "reviewed", author: "A", reviewer: "B", reviewedOn: "2025-03-01" };
  assert.ok(isReviewed(reviewed));
  for (const record of [undefined, pending, { ...reviewed, status: "pending" },
    ...[{ author: " " }, { title: "" }, { reviewer: "" }, { reviewedOn: "2025-02-30" },
      { reviewedOn: "2999-01-01" }, { scope: "" }, { url: "javascript:void(0)" }]
      .map(change => ({ ...reviewed, ...change }))])
    assert.equal(isReviewed(record), false);
});
