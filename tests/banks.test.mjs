import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { drafts, evidence } from "../docs/drafts/batch.ts";
import { isReviewed, validRecord } from "../src/lib/editorial.ts";
import { sources } from "../src/data/sources.ts";
import baseline from "./baseline-banks.json" with { type: "json" };

// Node needs the project's alias when exercising the real bookmark and attempt code.
const hook = registerHooks({
  resolve(name, context, next) {
    if (name.startsWith("@/data/"))
      return next(new URL("../src/" + name.slice(2) + ".ts", import.meta.url).href, context);
    return next(name, context);
  },
});
const { parts, validAttempt, validItem, fields } = await import("../src/lib/study.ts");
hook.deregister();

const live = {
  pharmacology: (await import("../src/data/pharmacology.ts")).pharmacologyData,
  sig: (await import("../src/data/sig.ts")).sigEntries,
  math: (await import("../src/data/math.ts")).mathTemplates,
  "federal-law": (await import("../src/data/federal-law.ts")).lawRulePairs,
  "case-vignette": (await import("../src/data/case-vignettes.ts")).caseVignettes,
};

function required(item, ...keys) {
  for (const key of keys) assert.ok(item[key]?.trim(), `Missing ${key} on ${item.id}`);
}

function validate(banks, records, published) {
  const seen = new Set();
  for (const [mode, entries] of Object.entries(banks)) {
    for (const item of entries) {
      required(item, "id");
      assert.ok(!item.id.startsWith("mixed-"), "Reserved mixed-test ID " + item.id);
      assert.ok(!seen.has(item.id), "Duplicate ID " + item.id);
      seen.add(item.id);
      if (!published || !baseline[mode].includes(item.id)) {
        assert.ok(validRecord(records[item.id]), "Missing source " + item.id);
        if (published) assert.ok(isReviewed(records[item.id]), "Pending review " + item.id);
      }
      if (mode === "pharmacology") required(item, ...fields);
      if (mode === "sig") {
        required(item, "sig", "plainEnglish");
        assert.ok(["decode", "spot-error"].includes(item.variant));
        assert.ok(item.abbreviations.length);
        for (const abbr of item.abbreviations) required(abbr, "abbr", "meaning");
        if (item.variant === "spot-error") {
          required(item, "errorField", "errorExplanation");
          assert.ok(item.sig.includes(item.errorField));
        }
      }
      if (mode === "federal-law") {
        required(item, "title", "leftHeading", "rightHeading");
        assert.ok(item.rows.length);
        for (const row of item.rows) {
          required(row, "rowLabel");
          for (const cell of [row.left, row.right]) required(cell, "label", "value");
        }
      }
      if (mode === "case-vignette") {
        required(item, "scenario");
        assert.ok(item.choices.length > 1);
        assert.equal(item.choices.filter(choice => choice.isCorrect).length, 1, "Invalid answer count");
        const answers = new Set(item.choices.map(choice => choice.text.trim().toLowerCase()));
        assert.equal(answers.size, item.choices.length, "Duplicate answer text");
        for (const choice of item.choices) {
          required(choice, "id", "text", "explanation");
          assert.equal(typeof choice.isCorrect, "boolean");
          assert.ok(!seen.has(choice.id), "Duplicate choice");
          seen.add(choice.id);
        }
      }
    }
  }
}

test("reviewable batch stays outside published banks", () => {
  validate(live, sources, true);
  validate(drafts, evidence, false);
  assert.deepEqual(Object.values(drafts).map(group => group.length), [10, 5, 3, 2]);
  const published = new Set(Object.values(live).flat().map(item => item.id));
  for (const item of Object.values(drafts).flat()) assert.ok(!published.has(item.id));
});

test("all historical IDs, bookmark targets and graded parts resolve", () => {
  for (const [mode, ids] of Object.entries(baseline)) {
    assert.deepEqual(live[mode].slice(0, ids.length).map(item => item.id), ids);
    for (const [index, item] of ids.entries()) {
      assert.ok(validItem({ mode, item }));
      const self = mode === "pharmacology" || live[mode][index].variant === "decode";
      for (const part of mode === "pharmacology" ? fields : parts(mode, index)) {
        assert.ok(validAttempt({ mode, item, part, grading: self ? "self" : "auto", correct: true,
          seconds: 8, session_id: "12345678-1234-1234-1234-123456789abc" }), item);
      }
    }
  }
});

test("bad fixtures cannot pass validation", () => {
  const first = drafts.pharmacology[0];
  const check = items => validate({ pharmacology: items }, evidence, false);
  assert.throws(() => check([{ ...first, id: "mixed-example" }]), /Reserved mixed-test ID/);
  assert.throws(() => check([first, first]), /Duplicate ID/);
  assert.throws(() => check([{ ...first, indication: " " }]), /Missing indication/);
  const duplicate = structuredClone(drafts);
  const choices = duplicate["case-vignette"][0].choices;
  choices[1].text = " " + choices[0].text.toUpperCase();
  assert.throws(() => validate(duplicate, evidence, false), /Duplicate answer text/);
  const invalid = structuredClone(drafts);
  invalid["case-vignette"][0].choices[0].isCorrect = true;
  assert.throws(() => validate(invalid, evidence, false), /Invalid answer count/);
  assert.throws(() => validate(drafts, {}, true), /Missing source/);
  assert.throws(() => validate(drafts, evidence, true), /Pending review/);
});
