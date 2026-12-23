# First review batch

The [PTCE content outline](https://www.ptcb.org/wp-content/uploads/2025/07/PTCE-Content-Outline.pdf) effective January 6, 2026 (v1.4, August 2024) guides this inventory. Counts describe exercises only. They do not measure readiness.

| Topic | Live before | Live after | Draft | Total if approved | Focus |
| --- | ---: | ---: | ---: | ---: | --- |
| Pharmacology | 12 | 12 | 10 | 22 | 1.1 medication classes and brand/generic pairs, expanding beyond metformin for diabetes |
| SIG | 12 | 12 | 5 | 17 | 4.1 units plus 3.2 high-risk abbreviations beyond the existing daily and unit examples |
| Federal law | 12 | 12 | 3 | 15 | 2.2 scheduling criteria, extending the I and II comparison to III, IV and V |
| Patient safety | 10 | 10 | 2 | 12 | 3.2 decimal and unit formatting alongside existing abbreviation cases |
| Math | 10 | 10 | 0 | 10 | Existing 4.1 practice, unchanged |

Remaining gaps include medication interactions, controlled substance disposal, recall procedures and infection prevention. Drug examples cover selected indications only. Check current labeling and equivalent generic names before approving any archived label.

## Release checklist

1. Follow [the editorial checklist](../editorial.md) for every ID in batch.ts. Current records are source leads pending attribution and qualified review. Confirm any updates to labels or laws. Verify each explanation and distractor.
2. Move approved records to the matching public bank and source registry together. Remove promoted drafts and adjust the batch count assertion. Append federal law entries because their index determines which cells are graded. Preserve existing IDs and part keys.
3. Keep these drafts out of the mixed test. Use only approved entries with unique question IDs after review. Run the full Node test suite with Node 24 and verify signed-in bookmarks and previous attempts against a test account before release.

Reserve the `mixed-` prefix for adapted questions in #26. Each adaptation requires its own approval. For each draft, confirm the original author with the contributor and record their attribution in the matching evidence entry before seeking independent review. The Git commit identifies the submitter only.
