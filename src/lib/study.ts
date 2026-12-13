import { pharmacologyData } from "@/data/pharmacology";
import { mathTemplates } from "@/data/math";
import { lawRulePairs } from "@/data/federal-law";
import { caseVignettes } from "@/data/case-vignettes";
import { sigEntries } from "@/data/sig";

export const catalog = {
  pharmacology: {
    title: "Flashcards",
    items: pharmacologyData.map((c) => ({ id: c.id, label: c.brandName })),
  },
  math: {
    title: "Pharmacy math",
    items: mathTemplates.map((c) => ({
      id: c.id,
      label: c.id.replaceAll("-", " "),
    })),
  },
  sig: {
    title: "Sig decoder",
    items: sigEntries.map((c) => ({ id: c.id, label: c.sig })),
  },
  "federal-law": {
    title: "Federal law",
    items: lawRulePairs.map((c) => ({ id: c.id, label: c.title })),
  },
  "case-vignette": {
    title: "Case vignettes",
    items: caseVignettes.map((c, i) => ({
      id: c.id,
      label: "Case " + (i + 1),
    })),
  },
};
export type Mode = keyof typeof catalog;
export type Bookmark = { mode: Mode; item: string };
export type Attempt = Bookmark & {
  session_id: string;
  part: string;
  grading: "auto" | "self" | "review";
  correct: boolean | null;
  seconds: number;
};
export type Recorded = Attempt & { recorded_at: string };
export const fields = [
  "brandName",
  "genericName",
  "drugClass",
  "indication",
] as const;

export function blanks(rowCount: number, pairIndex: number) {
  const list: { rowIndex: number; side: "left" | "right" }[] = [];
  for (let i = 0; i < rowCount; i++) {
    if ((i + pairIndex) % 2 === 0)
      list.push({ rowIndex: i, side: i % 2 === 0 ? "left" : "right" });
  }
  if (!list.length && rowCount) list.push({ rowIndex: 0, side: "left" });
  return list;
}

export function parts(mode: Mode, index: number) {
  const pair = lawRulePairs[index];
  return mode === "federal-law" && pair
    ? blanks(pair.rows.length, index).map((b) => b.rowIndex + "-" + b.side)
    : [""];
}

export function validItem(b: Bookmark) {
  return (
    b &&
    Object.hasOwn(catalog, b.mode) &&
    catalog[b.mode].items.some((i) => i.id === b.item)
  );
}

export function validAttempt(a: Attempt) {
  if (
    !validItem(a) ||
    typeof a.session_id !== "string" ||
    !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(a.session_id) ||
    !Number.isInteger(a.seconds) ||
    a.seconds < 0 ||
    a.seconds > 3600
  )
    return false;
  const index = catalog[a.mode].items.findIndex((i) => i.id === a.item);
  if (a.mode === "pharmacology") {
    return (
      fields.some((f) => f === a.part) &&
      (a.grading === "review"
        ? a.correct === null
        : a.grading === "self" && typeof a.correct === "boolean")
    );
  }
  const self = a.mode === "sig" && sigEntries[index].variant === "decode";
  return (
    a.grading === (self ? "self" : "auto") &&
    typeof a.correct === "boolean" &&
    parts(a.mode, index).includes(a.part)
  );
}
