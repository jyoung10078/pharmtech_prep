import { caseVignettes } from "./case-vignettes.ts";
import { pharmacologyData } from "./pharmacology.ts";
import { lawRulePairs } from "./federal-law.ts";
import { sigEntries } from "./sig.ts";
import { mathTemplates } from "./math.ts";
import { isReviewed, type ReviewRecord } from "../lib/editorial.ts";
import { ready, type Question } from "../lib/mixed-test.ts";

// Server-only selection. Review the complete adapted question and distractors.
const approvals: Partial<Record<string, ReviewRecord>> = {};
function pair(
  mode: Question["mode"],
  source: string,
  prompt: string,
  correct: string,
  other: string,
  explanation: string,
): Question {
  return {
    mode,
    id: "mixed-" + source,
    prompt,
    choices: [correct, other].map((text, index) => ({
      id: source + "-" + index,
      text,
      isCorrect: index === 0,
      explanation,
    })),
  };
}
const cards = pharmacologyData.filter((c) =>
  ["pharm-001", "pharm-002"].includes(c.id),
);
const sigs = sigEntries.filter((s) => ["sig-001", "sig-002"].includes(s.id));
const math = [
  pair(
    "math",
    "days-supply",
    "For a practice exercise, how long do 30 tablets last at 2 tablets per day?",
    "15 days",
    "60 days",
    "Divide the supply by daily use. 30 tablets ÷ 2 tablets per day gives 15 days.",
  ),
  pair(
    "math",
    "mg-to-mcg",
    "Convert 3 mg to micrograms.",
    "3,000 mcg",
    "0.003 mcg",
    "Multiply by 1,000 micrograms per milligram. 3 × 1,000 gives 3,000 mcg.",
  ),
];
const candidates: Question[] = [
  ...math.filter((q) => mathTemplates.some((t) => q.id === "mixed-" + t.id)),
  ...(cards.length === 2 ? cards : []).map((c, i) =>
    pair(
      "pharmacology",
      c.id,
      "What is the generic name of " + c.brandName + "?",
      c.genericName,
      cards[1 - i].genericName,
      c.brandName +
        " is the brand name for " +
        c.genericName +
        ", a " +
        c.drugClass +
        ".",
    ),
  ),
  ...(sigs.length === 2 ? sigs : []).map((s, i) =>
    pair(
      "sig",
      s.id,
      "Which translation matches " + s.sig + "?",
      s.plainEnglish,
      sigs[1 - i].plainEnglish,
      s.abbreviations.map((a) => a.abbr + " means " + a.meaning).join(". "),
    ),
  ),
  ...caseVignettes
    .filter((c) => ["cv-002", "cv-003"].includes(c.id))
    .map((c) => ({
      mode: "case-vignette" as const,
      id: "mixed-" + c.id,
      prompt: c.scenario,
      choices: c.choices,
    })),
  ...lawRulePairs
    .filter((p) => p.id === "dea-form-222-vs-106")
    .flatMap((p) =>
      p.rows
        .filter((r) => r.rowLabel === "Purpose")
        .flatMap((r) => [
          pair(
            "federal-law",
            p.id + "-left",
            "Which form is used for " + r.left.label + "?",
            p.leftHeading,
            p.rightHeading,
            p.leftHeading + " — " + r.left.value + ".",
          ),
          pair(
            "federal-law",
            p.id + "-right",
            "Which form serves this purpose? " + r.right.value,
            p.rightHeading,
            p.leftHeading,
            p.rightHeading + " — " + r.right.value + ".",
          ),
        ]),
    ),
];
export const bank = candidates.filter((q) => isReviewed(approvals[q.id]));
export const published = ready(bank);
export const testPath = "/ptcb-practice-test";
