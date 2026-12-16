# Design Document

## Overview

PharmTech Prep is a Next.js 16.5.1 (App Router) application with React 19.3.1, TypeScript 5 and Tailwind CSS 4.3.3. All five study mechanics run entirely client-side against a local mock data module — no backend, no authentication. The application targets desktop browsers (≥1280 px wide) and uses a shared layout shell with a persistent top nav.

The project structure reflects the repository. The following interaction contracts and verification plans describe the intended behavior. See [tasks.md](tasks.md) for remaining implementation work.

---

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js 16.5.1 App Router | File-based routing, layouts, RSC support; widely adopted |
| Language | TypeScript | Type-safe data models required by Req 7.2 |
| Styling | Tailwind CSS | Utility-first; fast to build consistent desktop UI |
| State | React `useState` / `useReducer` (per-page) | No cross-page session state needed; keeps it simple |
| Data | Local TS modules in `src/data/` | Satisfies Req 7; trivially swappable for an API later |
| Animation | CSS `perspective` + `rotateY` transform | Flip-card effect without a library dependency |
| Math evaluation | Pure JS arithmetic in template functions | Avoids a CAS library; sufficient for dimensional analysis |

---

## Architecture

```mermaid
graph TD
  A[Browser] --> B[Next.js App Router]
  B --> C[RootLayout — top nav, global styles]
  C --> D[/ Dashboard page]
  C --> E[/study/pharmacology]
  C --> F[/study/math]
  C --> G[/study/sig]
  C --> H[/study/federal-law]
  C --> I[/study/case-vignette]

  E --> J[src/data/pharmacology.ts]
  F --> K[src/data/math.ts]
  G --> L[src/data/sig.ts]
  H --> M[src/data/federal-law.ts]
  I --> N[src/data/case-vignettes.ts]
```

All pages under `/study/*` are client components (`'use client'`) because they manage interactive state. The root layout and dashboard are server components.

---

## Project Structure

```
pharmtech_prep/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # RootLayout — persistent nav
│   │   ├── page.tsx                # Dashboard (/)
│   │   └── study/
│   │       ├── pharmacology/
│   │       │   └── page.tsx
│   │       ├── math/
│   │       │   └── page.tsx
│   │       ├── sig/
│   │       │   └── page.tsx
│   │       ├── federal-law/
│   │       │   └── page.tsx
│   │       └── case-vignette/
│   │           └── page.tsx
│   ├── components/
│   │   ├── NavBar.tsx
│   │   ├── MechanicCard.tsx        # Dashboard card
│   │   ├── ProgressBar.tsx
│   │   ├── FlipCard.tsx
│   │   ├── StepSolution.tsx        # Dimensional analysis reveal
│   │   ├── SigLabel.tsx            # Mock prescription label
│   │   ├── RulePairGrid.tsx        # Side-by-side law comparison
│   │   └── VignetteCard.tsx
│   └── data/
│       ├── types.ts                # Shared TypeScript interfaces
│       ├── pharmacology.ts
│       ├── math.ts
│       ├── sig.ts
│       ├── federal-law.ts
│       └── case-vignettes.ts
├── public/
├── next.config.ts
└── tsconfig.json
```

---

## Components and Interfaces

### NavBar

Persistent header rendered by `RootLayout`. Displays the app name "PharmTech Prep" and links to the Dashboard.

### MechanicCard

Props: `title: string`, `description: string`, `icon: React.ReactNode`, `href: string`  
Rendered as a Next.js `<Link>` wrapping a styled card. Used on the Dashboard to satisfy Req 1.1–1.3.

### FlipCard (`/study/pharmacology`)

The page controls the flip through the `flipped` and `onFlip` props.
Front face: shows the visible fields. Back face: reveals the hidden field.  
CSS `perspective` + `rotateY(180deg)` transition produces the flip animation.

### StepSolution (`/study/math`)

Receives a `steps: { label: string; expression: string; result: string }[]` array and renders each step sequentially. Shown only after the user clicks "Show Solution" (Req 3.5).

### SigLabel (`/study/sig`)

Renders a styled mock prescription label with fields: patient name, prescriber, drug, quantity, and Sig string. The Sig string is visually prominent. In `spot-error` variant, all fields are clickable — clicking a field highlights it as the user's selection. The correct erroneous field is revealed after submission (Req 4.5).

### RulePairGrid (`/study/federal-law`)

Renders two columns (left rule, right rule) with shared row labels. Blank cells are replaced with `<input>` fields until answered. Each pair must have at least one cell marked `blank`. Reject whitespace-only entries. Compare the normalized input with the canonical value and each authored alias using `.toLowerCase().trim()` on all strings. Lock each submitted cell and reveal its canonical answer with inline feedback. Enable advancement once every blank is graded. Reset submissions on advance (Req 5.2–5.8).

### VignetteCard (`/study/case-vignette`)

Renders scenario stem + four labeled answer buttons. After selection, all buttons update to show correct (green) / incorrect (red) state and explanations expand below each choice (Req 6.3–6.4).

---

## Data Models

Target contracts for `src/data/types.ts`. The math inputs and rounding policy, structured prescription fields, and authored law blanks and aliases below are proposed changes. Today the generator returns display steps and an answer, the label uses fixed placeholders and grades every error against the Sig field, and the law page derives blanks from row and pair indices. Migrate data, components and tests together for each mechanic.

```typescript
export interface Flashcard {
  id: string;
  brandName: string;
  genericName: string;
  drugClass: string;
  indication: string;
}

export type FlashcardField = 'brandName' | 'genericName' | 'drugClass' | 'indication';

export interface MathStep {
  label: string;
  expression: string;
  result: string;
}

export interface MathProblemTemplate {
  id: string;
  ranges: Record<string, { min: number; max: number; unit: string }>;
  generateProblem: (fixedInputs?: Record<string, number>) => {
    inputs: Record<string, number>;
    rounding: { decimalPlaces: number; mode: 'half-up' | 'up' | 'down' };
    statement: string;
    answer: number;
    tolerance: number;   // acceptable ± rounding error
    unit: string;
    steps: MathStep[];
  };
}

export type PrescriptionField = 'patient' | 'prescriber' | 'drug' | 'qty' | 'sig';

export type SigEntry = {
  id: string;
  fields: Record<PrescriptionField, string>;
  plainEnglish: string;
  abbreviations: { abbr: string; meaning: string }[];
} & (
  | { variant: 'decode' }
  | { variant: 'spot-error'; errorField: PrescriptionField; errorExplanation: string }
);

export interface LawRuleCell {
  label: string;
  value: string;
  blank: boolean;
  aliases?: string[];
}

export interface LawRulePair {
  id: string;
  title: string;
  leftHeading: string;
  rightHeading: string;
  rows: { rowLabel: string; left: LawRuleCell; right: LawRuleCell }[];
}

export interface AnswerChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface CaseVignette {
  id: string;
  scenario: string;
  choices: AnswerChoice[];
}
```

---

## Page-Level State Machines

### Pharmacology Flashcard

```
SETUP → (user picks hidden field) → IN_SESSION → (last card viewed) → COMPLETE
  IN_SESSION: { currentIndex, flipped }
  COMPLETE → (restart) → SETUP with index 0 and flipped false
```

### Math Generator

```
IDLE → (generate) → PROBLEM_ACTIVE → (submit) → ANSWERED
  ANSWERED: (generate new) → PROBLEM_ACTIVE
  PROBLEM_ACTIVE or ANSWERED → (toggle solution) → same state
  Invalid input keeps the problem active. Generating clears prior input, feedback and solution.
```

### Sig Decoder

```
QUESTION → (submit) → REVEALED (shows correct answer + self-grade buttons) → (self-grade) → NEXT / DONE
```

For `spot-error`, require a selected field before submission. Compare its key with `errorField`, lock the answer, reveal the correct field, error explanation and abbreviation meanings, then allow advancement without self-grading. Keep the pharmacy header static.

### Federal Law Drills

```
DRILL_ACTIVE → (all blanks answered) → DRILL_COMPLETE → (next drill) → DRILL_ACTIVE (or SET_DONE)
```

### Case Vignette

```
UNANSWERED → (select choice) → ANSWERED → (next) → UNANSWERED (or SUMMARY)
```

---

## Session and accessibility targets

Keep progress local to each study page. Restart, reload or leaving the route clears progress and feedback. Count only the first selection per vignette. Show the final correct count and percentage rounded to one decimal place after the last answer has been reviewed.

Use native buttons, labeled inputs, keyboard operation and visible focus throughout. Move focus to the next prompt or summary on advancement. Associate validation messages with their controls, announce feedback through a live region and include text alongside color. Hide unrevealed answers from assistive technology and disable flip transitions when reduced motion is requested.

## Error Handling

| Scenario | Handling |
|----------|----------|
| Invalid math answer | Trim and validate the entire input as a finite nonnegative decimal. Reject empty, malformed or partial values inline before grading (Req 3.6–3.7) |
| Empty text submission (Sig) | Inline validation; submission blocked |
| Mock data array empty | Check before indexing or initializing a drill. Render "No content available" with a Dashboard link |
| Navigation to unknown route | Next.js default 404 page |

---

## Testing Strategy

Vitest, React Testing Library and a DOM test environment still need to be installed and configured. Add a repeatable test command and cover the following flows.

- Exercise Dashboard navigation and the persistent home link across all six routes.
- Flip, advance and restart with a different field. Confirm hidden answers stay hidden until revealed.
- Test math validation, solution toggling and reset alongside the independent calculation checks below.
- Test both Sig variants, including correct and incorrect selections across at least two different error targets.
- Exercise authored law blanks, aliases, whitespace rejection, locked answers and advancement.
- Complete a vignette set, checking explanations, duplicate clicks, summary rounding and reset.
- Exercise empty data, keyboard interaction and feedback announcements. Manually check focus, screen reader output, reduced motion and layout at 1280 and 1440 px.

## Content review and validation

Maintain a local review record keyed by mechanic and item ID. Record source references, review dates, exam outline mapping and corrections. Check source support and accuracy independently of structural tests. Capture the reviewer, source locator, content revision, exam outline version and objective, and outcome. Exclude unresolved items from release until corrected and reviewed again. Validate unique IDs, nonempty required fields, resolvable Sig targets, authored law blanks, and exactly four choices with one correct answer and explanations per vignette. Test invalid fixtures as well as the shipped datasets.

## Math verification

Display units and rounding instructions with each problem. Generate named numeric inputs within the declared ranges. Tests can supply fixed inputs to exercise endpoints. Apply the template's rounding policy once to the final result and use the rounded answer consistently in the solution and grader.

For each template ID, maintain an independent reference calculation and reviewed examples in tests. Exercise generated cases and deterministic boundary inputs. Confirm every required input is finite and within range, the tolerance is finite and nonnegative, and the stored answer equals the independently rounded reference result. Display strings and the generator's own answer cannot serve as the reference calculation.

Accept a valid submission when its absolute difference from the rounded answer is at most the declared tolerance. Use exact decimal comparison or scaled integers at the maximum precision of the submission, answer and tolerance. Test both inclusive limits, values just outside, and zero tolerance. Verify that deliberately changing an answer fails the reference check.

## Implementation sequence

Follow the dependency graph in [tasks.md](tasks.md). Waves 0–3 run in sequence. Waves 4–8 can proceed independently after the Dashboard checkpoint. Wave 9 follows the five mechanics. Its test work can overlap the Wave 10 follow-ups. Wave 11 audits the combined result after both waves finish. Record the checks performed before marking a checkpoint complete.
