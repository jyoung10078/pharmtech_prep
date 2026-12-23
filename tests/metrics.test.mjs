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

import { studyPlan } from "../src/lib/metrics.ts";
const responses = (mode, correct, n = 3, user_id = "a") =>
  Array.from({ length: n }, () => ({ ...rows[2], mode, correct, user_id }));
test("only signed-in users with the exact rollout setting get a preview", () => {
  for (const setting of [undefined, "", "true", "disabled"])
    assert.equal(studyPlan(setting, "a", []), null);
  assert.equal(studyPlan("enabled", "", []), null);
});
test("empty, sparse and ungraded history use a neutral starter", () => {
  const empty = studyPlan("enabled", "a", []);
  assert.equal(empty.mode, "math");
  assert.deepEqual(
    studyPlan("enabled", "a", [
      ...responses("sig", false, 2),
      ...responses("sig", null, 8).map((r) => ({ ...r, grading: "review" })),
    ]),
    empty,
  );
});
test("select lowest score across latest ten and break ties by sample then topic", () => {
  const plan = (rows) => studyPlan("enabled", "a", rows);
  assert.equal(
    plan([...responses("sig", false), ...responses("math", false)]).mode,
    "math",
  );
  assert.equal(
    plan([...responses("sig", false, 4), ...responses("math", false)]).mode,
    "sig",
  );
  const strong = plan([
    ...responses("math", true, 10),
    ...responses("math", false, 20),
  ]);
  assert.match(strong.reason, /80%/);
  assert.equal(
    plan([...responses("sig", false), ...responses("math", true)]).mode,
    "sig",
  );
});
test("recommendations stay isolated between accounts even with mixed rows", () => {
  const rows = [
    ...responses("sig", true),
    ...responses("pharmacology", false, 5, "b"),
  ];
  assert.equal(studyPlan("enabled", "a", rows).mode, "sig");
  assert.equal(studyPlan("enabled", "b", rows).mode, "pharmacology");
});
