import test from "node:test";
import assert from "node:assert/strict";
import {
  topics,
  ready,
  startTest,
  submit,
  grade,
} from "../src/lib/mixed-test.ts";

const bank = topics.flatMap((mode) =>
  [1, 2, 3].map((n) => ({
    id: mode + n,
    mode,
    prompt: mode + " " + n,
    choices: [
      { id: "a", text: "First", explanation: "Reason", isCorrect: true },
      { id: "b", text: "Second", explanation: "Reason", isCorrect: false },
    ],
  })),
);

test("a run draws two distinct questions per topic", () => {
  const run = startTest(bank);
  assert.equal(new Set(run.questions.map((q) => q.id)).size, 10);
  for (const topic of topics)
    assert.equal(run.questions.filter((q) => q.mode === topic).length, 2);
});

test("missing coverage, duplicate IDs and ambiguous questions block publication", () => {
  assert(!ready([]));
  assert.throws(() => startTest(bank.slice(2)));
  assert(!ready([...bank, bank[0]]));
  assert(
    !ready([
      {
        ...bank[0],
        choices: bank[0].choices.map((c) => ({ ...c, isCorrect: true })),
      },
      ...bank.slice(1),
    ]),
  );
});

test("answers do not redraw questions and repeated submits are ignored", () => {
  let run = startTest(bank);
  const original = run.questions;
  for (const [index, q] of original.entries()) {
    assert.equal(submit(run, q.id, "bogus"), run);
    run = submit(run, q.id, index % 2 ? "b" : "a");
    assert.equal(submit(run, q.id, "a"), run);
    assert.equal(run.questions, original);
  }
  assert.equal(grade(run), 5);
  const retry = startTest(bank);
  assert.equal(grade(retry), 0);
  assert.deepEqual(retry.answers, []);
});

test("every topic needs two reviewed questions", () => {
  const complete = bank.filter(q => !q.id.endsWith("3"));
  assert.ok(ready(complete));
  for (const topic of topics) {
    assert.ok(!ready(complete.filter(q => q.id !== topic + "1")), topic);
  }
});

for (const [base, visible] of [
  [process.env.MIXED_TEST_URL, false],
  [process.env.MIXED_FIXTURE_URL, true],
]) {
  test("mixed route, discovery links and sitemap " + (visible ? "available" : "hidden"),
    { skip: !base }, async () => {
      const path = "/ptcb-practice-test";
      const route = await fetch(base + path);
      assert.equal(route.status, visible ? 200 : 404);
      assert.equal((await route.text()).includes("Start practice test"), visible);
      for (const page of ["/", "/study", "/sitemap.xml"]) {
        const response = await fetch(base + page);
        assert.equal(response.status, 200, page);
        const marker = page === "/sitemap.xml" ? path + "</loc>" : 'href="' + path + '"';
        assert.equal((await response.text()).includes(marker), visible, page);
      }
    });
}
