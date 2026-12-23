import type { ReviewRecord } from "./editorial";

export type Lesson = {
  id: "days-supply" | "mg-to-mcg" | "iv-flow-rate-ml-hr";
  slug: string;
  title: string;
  description: string;
  formula: string;
  examples: [string, string];
  mistake: string;
  review: ReviewRecord;
};

const pending = {
  author: null, status: "pending", reviewer: null, reviewedOn: null,
} as const;

export const lessons: Lesson[] = [
  {
    id: "days-supply",
    slug: "days-supply",
    title: "Calculate days’ supply for tablets",
    description: "Find the daily tablet count for a fixed schedule, then work out how many complete days the quantity covers.",
    formula: "Days = total tablets ÷ (tablets per dose × doses per day). Count only complete days in these exercises.",
    examples: [
      "For 60 tablets at 1 tablet twice daily, the daily count is 1 × 2 = 2 tablets. Divide 60 by 2 to get 30 days.",
      "For 84 tablets at 2 tablets three times daily, the daily count is 2 × 3 = 6 tablets. Divide 84 by 6 to get 14 days.",
    ],
    mistake: "Dividing by the tablets in one dose gives the number of doses. Include how often the dose repeats each day.",
    review: {
      ...pending,
      title: "CMS • Pharmacy Auditing and Dispensing Job Aid: Billing Oral Products",
      url: "https://www.cms.gov/sites/default/files/repo-new/47/Pharmacy%20Self-Auditing%20JobAid%20OralProducts.pdf",
      scope: "US • Oral products, days’ supply arithmetic",
    },
  },
  {
    id: "mg-to-mcg",
    slug: "mg-to-mcg",
    title: "Convert milligrams to micrograms",
    description: "Use metric prefixes to convert mg to mcg and check the direction of the conversion.",
    formula: "Mass in mcg = mass in mg × 1,000 mcg/mg. Keep the full result.",
    examples: [
      "For 3 mg, multiply 3 mg × 1,000 mcg/mg = 3,000 mcg.",
      "For 0.075 mg, multiply 0.075 mg × 1,000 mcg/mg = 75 mcg.",
    ],
    mistake: "Dividing by 1,000 reverses the conversion. A microgram is smaller, so the same mass takes more micrograms.",
    review: {
      ...pending,
      title: "NIST • Metric (SI) Prefixes",
      url: "https://www.nist.gov/pml/owm/metric-si-prefixes",
      scope: "SI • milli and micro",
    },
  },
  {
    id: "iv-flow-rate-ml-hr",
    slug: "iv-flow-rate",
    title: "Calculate IV flow rate in mL/hr",
    description: "Divide volume by time and convert minutes into hours before calculating a constant hourly rate.",
    formula: "Rate (mL/hr) = volume (mL) ÷ time (hr). Round the final result to the nearest tenth for practice.",
    examples: [
      "For 600 mL over 4 hours, divide 600 mL ÷ 4 hr = 150 mL/hr.",
      "For 250 mL over 90 minutes, convert 90 ÷ 60 = 1.5 hr. Then 250 mL ÷ 1.5 hr ≈ 166.7 mL/hr.",
    ],
    mistake: "Dividing by minutes gives mL/min. Convert the time to hours first to obtain mL/hr.",
    review: {
      ...pending,
      title: "Open RN • Initiate IV Therapy",
      url: "https://www.ncbi.nlm.nih.gov/sites/books/NBK594499/",
      scope: "Nursing Advanced Skills • IV pump rates",
    },
  },
];

export function findLesson(items: readonly Lesson[], slug: string) {
  return items.find(lesson => lesson.slug === slug);
}
