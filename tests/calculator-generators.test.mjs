import assert from "node:assert/strict";
import test from "node:test";
import { mathTemplates } from "../src/data/math.ts";

test("generator fixtures preserve template identifiers, answers and units", t => {
  t.mock.method(Math, "random", () => 0.5);
  for (const [id, expected, unit] of [
    ["days-supply", 6, "days"],
    ["iv-flow-rate-ml-hr", 137.5, "mL/hr"],
    ["mg-to-mcg", 5050, "mcg"],
  ]) {
    const template = mathTemplates.find(item => item.id === id);
    const problem = template.generateProblem();
    assert.equal(problem.answer, expected);
    assert.equal(problem.unit, unit);
    assert.equal(problem.steps.at(-1).result, expected + " " + unit);
  }
});
