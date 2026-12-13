import test from "node:test";
import assert from "node:assert/strict";
import { activity, score } from "../src/lib/metrics.ts";

const now = new Date("2026-03-09T04:15:00Z");
const rows = [
  {
    item: "a",
    mode: "pharmacology",
    session_id: "a",
    grading: "review",
    correct: null,
    seconds: 10,
    recorded_at: now.toISOString(),
  },
  {
    item: "a",
    mode: "pharmacology",
    session_id: "b",
    grading: "self",
    correct: true,
    seconds: 20,
    recorded_at: "2026-03-08T06:30:00Z",
  },
  {
    item: "b",
    mode: "math",
    session_id: "c",
    grading: "auto",
    correct: false,
    seconds: 30,
    recorded_at: "2026-03-08T05:30:00Z",
  },
];

test("empty history", () => {
  const result = activity([], "UTC", now);
  assert.equal(result.streak, 0);
  assert.equal(score([], "auto"), "—");
  assert.equal(
    result.week.reduce((a, b) => a + b),
    0,
  );
});
test("local date boundaries across spring DST and a missed day", () => {
  const result = activity(rows, "America/Chicago", now);
  assert.equal(result.streak, 2);
  assert.deepEqual(result.week.slice(-2), [30, 30]);
  assert.equal(result.examDays("2026-03-09"), 1);
  assert.equal(activity(rows, "UTC", now).week[6], 10);
  assert.equal(activity(rows, "UTC", new Date("2026-03-11")).streak, 0);
});
test("graded results stay separate from recall and ungraded reviews", () => {
  const result = activity(rows, "UTC", now);
  assert.equal(result.recalled, 1);
  assert.equal(score(rows, "auto"), "0% (0/1)");
  assert.equal(score(rows, "self"), "100% (1/1)");
  assert.equal(result.missed[0].row.item, "b");
});
