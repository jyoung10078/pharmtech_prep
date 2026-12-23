// Review packet only. Never import these drafts from the application.
import type { Flashcard, SigEntry, LawRulePair, CaseVignette } from "../../src/data/types";
import type { ReviewRecord } from "../../src/lib/editorial";

const labels = [
  ["pharm-013", "Januvia", "sitagliptin", "DPP-4 inhibitor", "2022/021995s050lbl"],
  ["pharm-014", "Tradjenta", "linagliptin", "DPP-4 inhibitor", "2023/201280s027lbl"],
  ["pharm-015", "Jardiance", "empagliflozin", "SGLT2 inhibitor", "2025/204629s063lbl"],
  ["pharm-016", "Farxiga", "dapagliflozin", "SGLT2 inhibitor", "2026/202293s035lbl"],
  ["pharm-017", "Victoza", "liraglutide", "GLP-1 receptor agonist", "2025/022341orig1s042lbl"],
  ["pharm-018", "Trulicity", "dulaglutide", "GLP-1 receptor agonist", "2026/125469s065lbl"],
  ["pharm-019", "Ozempic", "semaglutide", "GLP-1 receptor agonist", "2026/209637Orig1s037"],
  ["pharm-020", "Actos", "pioglitazone", "Thiazolidinedione", "2017/021073s049lbl"],
  ["pharm-021", "Amaryl", "glimepiride", "Sulfonylurea", "2018/020496s029lbl"],
  ["pharm-022", "Precose", "acarbose", "Alpha-glucosidase inhibitor", "2015/020482s027lbl"],
];

const pharmacology: Flashcard[] = labels.map(([id, brandName, genericName, drugClass]) => ({
  id, brandName, genericName, drugClass,
  indication: "Improve blood sugar control in adults with type 2 diabetes alongside diet and exercise",
}));

const sig: SigEntry[] = [
  {
    id: "sig-013", variant: "decode", sig: "Take 2 mL by mouth daily",
    plainEnglish: "Take two milliliters by mouth each day.",
    abbreviations: [{ abbr: "mL", meaning: "milliliters" }],
  },
  {
    id: "sig-014", variant: "decode", sig: "Take 25 mcg by mouth daily",
    plainEnglish: "Take twenty-five micrograms by mouth each day.",
    abbreviations: [{ abbr: "mcg", meaning: "micrograms" }],
  },
  {
    id: "sig-015", variant: "spot-error", sig: "Take one tablet QOD",
    plainEnglish: "Take one tablet every other day.",
    abbreviations: [{ abbr: "QOD", meaning: "every other day" }],
    errorField: "QOD",
    errorExplanation: "The O may look like an I, changing the frequency to four times daily. Spell out every other day.",
  },
  {
    id: "sig-016", variant: "spot-error", sig: "Take 2 cc by mouth daily",
    plainEnglish: "Take two milliliters by mouth daily.",
    abbreviations: [{ abbr: "cc", meaning: "cubic centimeters" }],
    errorField: "cc",
    errorExplanation: "A handwritten cc can resemble a unit abbreviation. Use mL for volume.",
  },
  {
    id: "sig-017", variant: "spot-error", sig: "Take 30 µg by mouth daily",
    plainEnglish: "Take thirty micrograms by mouth daily.",
    abbreviations: [{ abbr: "µg", meaning: "micrograms" }],
    errorField: "µg",
    errorExplanation: "The first symbol can resemble m and turn micrograms into milligrams. Write mcg.",
  },
];

const schedules = {
  II: ["High", "Potentially severe physical or psychological dependence"],
  III: ["Lower than I and II", "Low to moderate physical or high psychological dependence"],
  IV: ["Low relative to III", "Limited physical or psychological dependence relative to III"],
  V: ["Low relative to IV", "Limited physical or psychological dependence relative to IV"],
};

function comparison(id: string, a: keyof typeof schedules, b: keyof typeof schedules): LawRulePair {
  return {
    id, title: `Federal criteria for schedules ${a} and ${b}`,
    leftHeading: `Schedule ${a}`, rightHeading: `Schedule ${b}`,
    rows: ["Potential for abuse", "Possible dependence from abuse"].map((rowLabel, index) => ({
      rowLabel,
      left: { label: schedules[a][index], value: schedules[a][index] },
      right: { label: schedules[b][index], value: schedules[b][index] },
    })),
  };
}

const law = [
  comparison("criteria-ii-iii", "II", "III"),
  comparison("criteria-iii-iv", "III", "IV"),
  comparison("criteria-iv-v", "IV", "V"),
];

const cases: CaseVignette[] = [
  {
    id: "cv-011",
    scenario: "A training label shows .4 mg. Which version keeps the same amount and reduces the risk of a tenfold misreading?",
    choices: [
      { id: "cv-011-a", text: "4 mg", isCorrect: false, explanation: "Dropping the point multiplies the amount by ten." },
      { id: "cv-011-b", text: "0.4 mg", isCorrect: true, explanation: "A leading zero makes the decimal more noticeable while keeping the amount unchanged." },
      { id: "cv-011-c", text: "0.04 mg", isCorrect: false, explanation: "The extra zero after the point divides the amount by ten." },
    ],
  },
  {
    id: "cv-012",
    scenario: "An exercise asks you to format a dose of eight units. Which version best avoids a misreading?",
    choices: [
      { id: "cv-012-a", text: "8 units", isCorrect: true, explanation: "A space separates the quantity from the fully written unit." },
      { id: "cv-012-b", text: "8U", isCorrect: false, explanation: "The U can look like a zero and suggest eighty." },
      { id: "cv-012-c", text: "8units", isCorrect: false, explanation: "Running the letters into the number makes the boundary harder to read." },
    ],
  },
];

export const drafts = { pharmacology, sig, "federal-law": law, "case-vignette": cases };

function pending(title: string, url: string, scope: string): ReviewRecord {
  return { title, url, scope, author: null, reviewer: null, reviewedOn: null, status: "pending" };
}

export const evidence: Record<string, ReviewRecord> = {};
for (const [id, brand, , , label] of labels) {
  const folder = brand === "Ozempic" ? "nda" : "label";
  evidence[id] = pending(
    `FDA ${brand} ${folder === "nda" ? "approval package" : "label"}`,
    `https://www.accessdata.fda.gov/drugsatfda_docs/${folder}/${label}.pdf`,
    `US · ${label.slice(0, 4)}`,
  );
}
for (const { id } of law) {
  evidence[id] = pending("21 USC § 812(b)", "https://uscode.house.gov/us/usc/119-120/t21/s812/", "US federal · October 2026");
}
for (const { id } of [...sig, ...cases]) {
  evidence[id] = pending(
    "ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations",
    "https://www.ismp.org/system/files/resources/2024-04/ISMP_ErrorProneAbbreviation_List.pdf",
    "2024 edition",
  );
}
