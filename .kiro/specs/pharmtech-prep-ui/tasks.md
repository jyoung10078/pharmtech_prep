# Implementation Plan: PharmTech Prep UI

## Overview

The plan covers twelve waves (0–11). Waves 0–8 record the original build. Wave 9 tracks outstanding verification. Waves 10 and 11 cover review findings and the final audit. See the dependency graph for parallel work.

Only `[x]` indicates completion. Treat `[ ]`, `[-]` and `[~]` as outstanding for verification. Keep historical markers and execution records until results are confirmed. Requirement numbers refer to [requirements.md](requirements.md), independently of task numbers.

## Tasks

### Wave 0 — Project Bootstrap

- [x] 1. Scaffold the Next.js project (current version 16.5.1 per `package.json`)
  - [x] 1.1 Run `npx create-next-app@latest` with `--typescript`, `--tailwind`, `--app`, `--src-dir` flags in the workspace root
    _Requirements: 1.4_
  - [x] 1.2 Remove default Next.js boilerplate (default page content, default globals CSS rules) while keeping the layout shell
    _Requirements: 1.4_
  - [x] 1.3 Verify the dev server starts and the root route renders without errors
    _Requirements: 1.1_

---

### Wave 1 — Shared Layout and Data Types

- [x] 2. Implement the shared layout shell and TypeScript data interfaces
  - [x] 2.1 Create `src/components/NavBar.tsx` — renders the "PharmTech Prep" app name and a home link
    _Requirements: 1.4_
  - [x] 2.2 Update `src/app/layout.tsx` to import and render `NavBar` and apply a desktop-first body wrapper
    _Requirements: 1.4_
  - [x] 2.3 Create `src/data/types.ts` with all TypeScript interfaces: `Flashcard`, `FlashcardField`, `MathStep`, `MathProblemTemplate`, `SigEntry`, `LawRulePair`, `LawRuleCell`, `AnswerChoice`, `CaseVignette`
    _Requirements: 7.2_
  - [x] 2.4 Checkpoint: confirm TypeScript compilation passes (`tsc --noEmit`) and NavBar renders on every route
    _Requirements: 1.4, 7.2_

---

### Wave 2 — Mock Data Layer

- [x] 3. Populate all five mock data modules (minimum 10 entries each)
  - [x] 3.1 Create `src/data/pharmacology.ts` — 10+ `Flashcard` entries covering brand/generic/class/indication
    _Requirements: 7.1, 7.3_
  - [x] 3.2 Create `src/data/math.ts` — 10+ `MathProblemTemplate` objects with parameterized `generateProblem()` functions
    _Requirements: 7.1, 7.3, 3.2_
  - [x] 3.3 Create `src/data/sig.ts` — 10+ `SigEntry` objects; at least 3 must be `variant: 'spot-error'`
    _Requirements: 7.1, 7.3, 4.5_
  - [x] 3.4 Create `src/data/federal-law.ts` — 10+ `LawRulePair` entries covering controlled substance schedules, DEA form requirements, and refill limits
    _Requirements: 7.1, 7.3, 5.6_
  - [x] 3.5 Create `src/data/case-vignettes.ts` — 10+ `CaseVignette` entries; each must have exactly 4 `AnswerChoice` objects with one `isCorrect: true`
    _Requirements: 7.1, 7.3, 6.2_
  - [x] 3.6 Checkpoint: `tsc --noEmit` passes; each data file exports its array with the correct inferred type
    _Requirements: 7.4_

---

### Wave 3 — Dashboard

- [x] 4. Build the Dashboard home page
  - [x] 4.1 Create `src/components/MechanicCard.tsx` — accepts `title`, `description`, `icon`, `href`; renders as a Next.js `<Link>` card with hover state
    _Requirements: 1.3_
  - [x] 4.2 Implement `src/app/page.tsx` — renders five `MechanicCard` instances in a grid pointing to the five study routes
    _Requirements: 1.1, 1.2, 1.3_
  - [x] 4.3 Checkpoint: visiting `/` shows all five cards; clicking each navigates to the correct route
    _Requirements: 1.1, 1.2_

---

### Wave 4 — Pharmacology Flashcard

- [x] 5. Build the Pharmacology Flashcard mechanic
  - [x] 5.1 Create `src/components/FlipCard.tsx` — CSS flip animation using `perspective` and `rotateY`; accepts `front` and `back` slots
    _Requirements: 2.4_
  - [x] 5.2 Create `src/components/ProgressBar.tsx` — displays `current / total` as a progress bar and label
    _Requirements: 2.6_
  - [x] 5.3 Implement `src/app/study/pharmacology/page.tsx` with setup screen (pick hidden field), session screen (FlipCard + ProgressBar + navigation buttons), and complete screen (restart option)
    _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_
  - [x] 5.4 Checkpoint: full user flow — pick a field, flip cards, reach complete screen, restart
    _Requirements: 2.3, 2.7_

---

### Wave 5 — Pharmacy Math Generator

- [x] 6. Build the Math Problem Generator mechanic
  - [x] 6.1 Create `src/components/StepSolution.tsx` — renders a `MathStep[]` as a numbered dimensional analysis breakdown
    _Requirements: 3.5_
  - [x] 6.2 Implement `src/app/study/math/page.tsx` with generate button, problem display, numeric input, submit logic (correct/incorrect within tolerance), "Show Solution" reveal, and inline validation error for non-numeric input
    _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
  - [x] 6.3 Checkpoint: generate 3 problems, submit correct and incorrect answers, verify solution reveal
    _Requirements: 3.4, 3.5_

---

### Wave 6 — Sig & Order Entry Decoder

- [x] 7. Build the Sig Decoder mechanic
  - [x] 7.1 Create `src/components/SigLabel.tsx` — renders a styled mock prescription label; highlights the erroneous field when `variant === 'spot-error'`
    _Requirements: 4.2, 4.5_
  - [x] 7.2 Implement `src/app/study/sig/page.tsx` with decode variant (user types translation → submit → reveal correct answer side-by-side → self-grade with "Got it" / "Missed it" buttons) and spot-error variant (user clicks a field on the label to identify the error → reveal explanation)
    _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_
  - [x] 7.3 Checkpoint: walk through one decode entry and one spot-error entry end-to-end
    _Requirements: 4.3, 4.5_

---

### Wave 7 — Federal Law Drills

- [x] 8. Build the Federal Law Comparison Drills mechanic
  - [x] 8.1 Create `src/components/RulePairGrid.tsx` — two-column table; blank cells render as inputs; before comparison normalize inputs with `.toLowerCase().trim()`; correct/incorrect feedback appears inline after submission
    _Requirements: 5.2, 5.3, 5.4_
  - [x] 8.2 Implement `src/app/study/federal-law/page.tsx` displaying one `LawRulePair` at a time; "Next Drill" enabled only when all blanks are answered
    _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_
  - [x] 8.3 Checkpoint: answer all blanks in two drills, verify "Next Drill" button appears and advances correctly
    _Requirements: 5.4, 5.5_

---

### Wave 8 — Case Vignette

- [x] 9. Build the Case Vignette mechanic
  - [x] 9.1 Create `src/components/VignetteCard.tsx` — scenario stem + four answer buttons; after selection all buttons flip to green/red with per-choice explanations
    _Requirements: 6.2, 6.3, 6.4_
  - [x] 9.2 Implement `src/app/study/case-vignette/page.tsx` with one `VignetteCard` at a time, "Next" button after answering, and summary screen (correct count + percentage) after all vignettes
    _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_
  - [x] 9.3 Checkpoint: answer 3 vignettes, verify correct/incorrect highlighting, reach summary screen
    _Requirements: 6.4, 6.6_

---

### Wave 9 — Polish and Verification

- [ ] 10. Final cross-cutting tasks
  - [-] 10.1 Add empty-state fallback rendering to each page (displayed when the data array is empty)
    _Requirements: 7.4, 7.6_
  - [-] 10.2 Review all pages at 1280 px and 1440 px viewport widths; fix any layout overflow
    _Requirements: 1.4_
  - [ ] 10.3 Run `tsc --noEmit` and resolve any remaining type errors
    _Requirements: 7.2_
  - [~] 10.4 Write a Vitest + React Testing Library integration test for the Pharmacology Flashcard full user flow
    Verify that advancing hides the next answer, the field stays locked during play, and restarting returns to setup and allows a different field.
    _Requirements: 2.3, 2.4, 2.5, 2.7, 2.8_
  - [~] 10.5 Write a Vitest property test for `MathProblemTemplate` answer self-consistency: for any generated problem, the recomputed result must be within `tolerance` of `answer`
    Derive expected values from raw parameters using independent test formulas for every template. Include range endpoints, reproducible random samples and a deliberately incorrect answer that must fail. Never parse display strings or reuse the generator's answer as the expected value.
    _Requirements: 3.2, 3.4, 3.8_

---

### Wave 10 — Review Follow-up

- [ ] 11. Implement and verify the revised acceptance criteria
  - [ ] 11.1 Configure Vitest, a DOM environment, React Testing Library and a repeatable test command. Test the dashboard's five links and persistent navigation. Verify the command works after a clean dependency install.
    _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [ ] 11.2 Replace hardcoded prescription details with typed fields. Require a valid field key and explanation for every spot-error record. Test a Sig target and a different target, wrong selections, delayed reveal, abbreviation explanations, blank translations and self-grading before advancement.
    _Requirements: 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8_
  - [ ] 11.3 Expose numeric inputs, units, allowed ranges and rounding rules per math template. Test invalid inputs, values on and just outside both tolerance boundaries, solution visibility after submission and reset on generation. Use these inputs in task 10.5.
    _Requirements: 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_
  - [ ] 11.4 Implement explicit law drill blanks and answer matching. Test a pair with multiple blanks, whitespace, case, accepted alternatives, incorrect answers, answer locking, advancement and the end of the set.
    _Requirements: 5.2, 5.3, 5.4, 5.5, 5.7, 5.8_
  - [ ] 11.5 Test the complete vignette flow with mixed answers. Verify four explanations per case, one score per question despite repeat clicks, percentage rounding, and a fresh score on restart. Fix discrepancies.
    _Requirements: 6.2, 6.3, 6.4, 6.5, 6.6, 6.7_
  - [ ] 11.6 Validate all five datasets. Check counts, unique IDs, required values, variant constraints, valid blanks, and four choices with one correct answer per case. Include failing fixtures and test each page with an empty dataset.
    _Requirements: 5.6, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_
  - [ ] 11.7 Map each item or template to an exam outline objective and source section. Record reviewer, date, revision and outcome for medication associations, Sig examples, federal rules and effective dates, case explanations and independent calculations. Exclude unresolved entries by ID and document corrections and renewed review before restoring them.
    _Requirements: 8.1, 8.2, 8.3, 8.4_
  - [ ] 11.8 Walk all six routes with keyboard and screen reader, then enable reduced motion. Verify focus order and visibility, accessible labels, announced feedback, non-color cues and card reveal. Fix failures and record the browser, assistive technology and results.
    _Requirements: 9.1, 9.2, 9.3, 9.4_
  - [ ] 11.9 Exercise restart, reload and navigation away and back in each mechanic. Verify reset behavior for answers, progress and scores. Add regression tests for any fixes.
    _Requirements: 2.8, 6.7, 10.1, 10.2_

---

### Wave 11 — Acceptance Audit

- [ ] 12. Verify the completed application against the revised spec
  - [ ] 12.1 Map every acceptance criterion to its implementation and a passing automated test or recorded manual check. Include all six routes at 1280 px and 1440 px. Record evidence and open a follow-up for each gap.
    _Requirements: 1–10 (all criteria)_
  - [ ] 12.2 Checkpoint: resolve gaps, repeat failed checks, then run the full test suite, TypeScript, lint and production build. Record commands and results, reconcile task markers, and confirm the documented framework versions and dependency graph match the repository.
    _Requirements: 1–10 (all criteria)_

## Execution order

- Complete waves 0–3 in order. Waves 4–8 can run in parallel after wave 3. Start waves 9 and 10 together once waves 4–8 pass.
- Run 11.1 before automated tests, including 10.4 and 10.5. Complete 11.3 before 10.5. Recheck data and content after model changes, and repeat accessibility and session checks after UI changes.
- Each wave finishes when its tasks and checks pass, including TypeScript compilation. Wave 11 depends on both waves 9 and 10.

## Task Dependency Graph

```json
{
  "waveDependencies": {
    "0": [], "1": [0], "2": [1], "3": [2],
    "4": [3], "5": [3], "6": [3], "7": [3], "8": [3],
    "9": [4, 5, 6, 7, 8], "10": [4, 5, 6, 7, 8], "11": [9, 10]
  },
  "taskDependencies": {
    "10.4": ["11.1"], "10.5": ["11.1", "11.3"], "12.2": ["12.1"]
  },
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "2.4"] },
    { "id": 2, "tasks": ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6"] },
    { "id": 3, "tasks": ["4.1", "4.2", "4.3"] },
    { "id": 4, "tasks": ["5.1", "5.2", "5.3", "5.4"] },
    { "id": 5, "tasks": ["6.1", "6.2", "6.3"] },
    { "id": 6, "tasks": ["7.1", "7.2", "7.3"] },
    { "id": 7, "tasks": ["8.1", "8.2", "8.3"] },
    { "id": 8, "tasks": ["9.1", "9.2", "9.3"] },
    { "id": 9, "tasks": ["10.1", "10.2", "10.3", "10.4", "10.5"] },
    { "id": 10, "tasks": ["11.1", "11.2", "11.3", "11.4", "11.5", "11.6", "11.7", "11.8", "11.9"] },
    { "id": 11, "tasks": ["12.1", "12.2"] }
  ]
}
```
