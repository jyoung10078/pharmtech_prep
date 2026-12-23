import type { Mode } from "@/lib/study";
import type { ReviewRecord } from "@/lib/editorial";

type Introduction = {
  heading: string;
  lead: string;
  example: string;
  related: Mode;
  link: string;
  review: ReviewRecord;
};

function pending(title: string, url: string, scope: string): ReviewRecord {
  return { title, url, scope, status: "pending", author: null, reviewer: null, reviewedOn: null };
}

const safetyReview = () => pending(
  "ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations",
  "https://www.ismp.org/system/files/resources/2024-04/ISMP_ErrorProneAbbreviation_List.pdf",
  "2024 edition",
);

export const introductions: Record<Mode, Introduction> = {
  math: {
    heading: "Check the direction of a conversion",
    lead: "Write both units before moving the decimal. A smaller unit needs a larger count.",
    example: "How many milliliters are in 0.75 L? Each liter contains 1,000 mL. Multiplying 0.75 L by 1,000 mL/L cancels liters and leaves 750 mL.",
    related: "sig", link: "Read units in prescription directions",
    review: pending("NIST Metric (SI) Prefixes", "https://www.nist.gov/pml/owm/metric-si-prefixes", "SI"),
  },
  pharmacology: {
    heading: "Connect the brand to its ingredient",
    lead: "Read the brand first. Then find the ingredient on the product label and say both names together.",
    example: "The Crestor label lists rosuvastatin in parentheses. That makes Crestor the brand and rosuvastatin the generic name. A flashcard can test that connection in either direction.",
    related: "case-vignette", link: "Practice patient safety decisions",
    review: pending("FDA Crestor label", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021366s047lbl.pdf", "US · 2026"),
  },
  sig: {
    heading: "Check the interval between doses",
    lead: "A SIG gives directions for use. When reading a frequency, look for abbreviations that could change the interval.",
    example: "Why avoid QOD? It means every other day, but a faint O can make it look like QD, meaning daily. Writing every other day spells out the interval.",
    related: "math", link: "Practice calculations with dosing intervals",
    review: safetyReview(),
  },
  "federal-law": {
    heading: "Compare federal scheduling criteria",
    lead: "A federal schedule describes more than abuse potential. Check each criterion separately and consult state rules for local requirements.",
    example: "Do Schedules III and IV differ on accepted medical use? Both recognize a US medical use. Their abuse potential differs because federal law defines Schedule IV as lower relative to III.",
    related: "pharmacology", link: "Study medication names and classes",
    review: pending("21 USC § 812(b)", "https://uscode.house.gov/us/usc/119-120/t21/s812/", "US federal · October 2026"),
  },
  "case-vignette": {
    heading: "Look for a decimal that could disappear",
    lead: "In a patient safety case, identify what someone could misread and explain the consequence.",
    example: "Why flag 3.0 mg in a sample order? If someone misses the point, the amount looks like 30 mg, ten times as much. Writing 3 mg avoids the trailing zero.",
    related: "sig", link: "Spot errors in prescription directions",
    review: safetyReview(),
  },
};
