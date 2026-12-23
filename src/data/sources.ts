import type { ReviewRecord } from "../lib/editorial";

function pending(title: string, url: string, scope: string): ReviewRecord {
  return { title, url, scope, status: "pending", author: null, reviewer: null, reviewedOn: null };
}

const abbreviations = pending(
  "ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations",
  "https://www.ismp.org/system/files/resources/2024-04/ISMP_ErrorProneAbbreviation_List.pdf",
  "2024 · QD and daily frequency",
);

export const sources: Partial<Record<string, ReviewRecord>> = {
  "mg-to-mcg": pending(
    "NIST Metric (SI) Prefixes",
    "https://www.nist.gov/pml/owm/metric-si-prefixes",
    "SI · milli and micro",
  ),
  "pharm-001": pending(
    "FDA Lipitor prescribing information",
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/020702s081lbl.pdf",
    "United States · 2024 label, highlights and indications",
  ),
  "dea-schedule-i-vs-ii": pending(
    "DEA Drugs of Abuse",
    "https://www.dea.gov/sites/default/files/2024-12/2024-Drugs-of-Abuse-508.pdf#page=10",
    "US federal · 2024 scheduling criteria only",
  ),
  "sig-009": abbreviations,
  "cv-008": abbreviations,
};
