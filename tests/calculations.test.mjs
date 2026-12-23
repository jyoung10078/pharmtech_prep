import assert from "node:assert/strict";
import test from "node:test";
import { calculate, fields } from "../src/lib/calculations.ts";

test("substitution, whole days, metric scaling and half-up rounding", () => {
  assert.match(calculate("days-supply", ["85","2","3"]), /14 complete days/);
  assert.match(calculate("mg-to-mcg", ["0.075"]), /75 mcg/);
  assert.match(calculate("iv-flow-rate-ml-hr", ["250","1.5"]), /166.7 mL\/hr/);
  assert.match(calculate("iv-flow-rate-ml-hr", ["5.1","2"]), /2.6 mL\/hr/);
});

test("reject invalid operands in every position", () => {
  for (const [topic, labels] of Object.entries(fields)) {
    assert.equal(calculate(topic, []), null);
    for (const index of labels.keys()) {
      for (const bad of ["", " ", "0", "-1", "1e999", "1000000", "NaN", "0.0001", "3 mg"]) {
        assert.equal(calculate(topic, labels.map((_, i) => i === index ? bad : "1")), null);
      }
    }
  }
  assert.equal(calculate("days-supply", ["1","0.5","1"]), null);
});

test("calculator precision and limits match each lesson", () => {
  assert.match(calculate("days-supply", ["999999", "2", "1"]), /499999 complete days/);
  assert.match(calculate("days-supply", ["1", "2", "1"]), /0 complete days/);
  assert.match(calculate("mg-to-mcg", [".001"]), /1 mcg \(exact\)/);
  assert.match(calculate("mg-to-mcg", ["999999.999"]), /999999999 mcg/);
  assert.match(calculate("iv-flow-rate-ml-hr", ["5.099", "2"]), /2.5 mL\/hr/);
  assert.match(calculate("iv-flow-rate-ml-hr", ["999999.999", ".001"]), /999999999.0 mL\/hr/);
});
