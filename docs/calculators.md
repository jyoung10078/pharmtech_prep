# Review before publishing math lessons

These three calculators use the lesson gates in src/lib/math-lessons.ts. All approvals are pending. Keep each lesson hidden until a qualified reviewer signs off on its examples, input constraints and arithmetic. Record the actual date, author and reviewer on the lesson and retain the approval evidence.

| Lesson | Source | Exercise constraints |
| --- | --- | --- |
| days-supply | [CMS oral products](https://www.cms.gov/sites/default/files/repo-new/47/Pharmacy%20Self-Auditing%20JobAid%20OralProducts.pdf) | Whole tablets and fixed daily schedule. Report complete days, rounding down. |
| iv-flow-rate | [Open RN IV therapy](https://www.ncbi.nlm.nih.gov/sites/books/NBK594499/) | Constant flow in mL/hr. Round half up to one decimal place. |
| mg-to-mcg | [NIST metric prefixes](https://www.nist.gov/pml/owm/metric-si-prefixes) | Multiply by 1,000 for whole micrograms. |

Inputs are positive, below one million and limited to three decimal places for mass, volume and time. These are arithmetic exercise limits, not clinical safety thresholds. Check keyboard submission, reset, error announcements and the practice link at mobile width. Confirm inputs stay local and a different lesson clears the form.

## Arithmetic checks for the review packet

The automated checks in tests/calculations.test.mjs cover these boundaries. Qualified approval remains pending for all three calculators.

| Calculator | Accepted inputs | Checked output | Qualified review |
| --- | --- | --- | --- |
| Days’ supply | 1–999999 whole tablets, tablets per dose and doses per day | 999999 ÷ (2 × 1) gives 499999 complete days. A partial day gives zero complete days. | Pending |
| IV flow | 0.001–999999.999 mL and hours, up to three decimals each | 5.099 mL over 2 hr gives 2.5 mL/hr. At 5.1 mL the tie rounds up to 2.6 mL/hr. | Pending |
| mg to mcg | 0.001–999999.999 mg, up to three decimals | Exact integer range of 1–999999999 mcg. | Pending |

For each row, retain the signed revision with the linked lesson review. Include confirmation that the practice link targets the matching exercise.
