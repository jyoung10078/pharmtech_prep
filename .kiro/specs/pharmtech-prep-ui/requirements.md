# Requirements Document

## Introduction

PharmTech Prep helps future pharmacy technicians prepare for the PTCB exam. It offers five practice modes designed for this application, runs on local mock data without a backend or authentication, and targets desktop browsers.

## Requirements

The review proposes criteria 2.8, 3.7–3.8, 4.7–4.8, 5.7–5.8, 6.7, 7.5–7.6 and sections 8–10. These include moving blank selection into the law dataset and supporting authored aliases. Implementation and verification are tracked in [tasks.md](tasks.md).

### Requirement 1: Dashboard / Home Screen

**User Story:** As a student, I want a home screen that shows all available study modes so I can quickly navigate to the type of practice I need.

#### Acceptance Criteria

1.1 THE PharmTech Prep application SHALL display a Dashboard page at the root route (`/`) listing all five study mechanics as navigable cards.

1.2 WHEN a user clicks a study mechanic card, THE PharmTech Prep application SHALL navigate the user to the corresponding study mechanic route.

1.3 THE PharmTech Prep application SHALL display the name, a short description, and an icon or illustration for each study mechanic card on the Dashboard.

1.4 THE PharmTech Prep application SHALL apply a consistent desktop-first layout across all pages with a persistent top navigation bar showing the application name.

---

### Requirement 2: Direct Pharmacology Flashcard

**User Story:** As a student, I want to practice drug names by flipping through flashcards that hide and reveal Brand name, Generic name, Drug Class, and Indication so I can memorize key associations.

#### Acceptance Criteria

2.1 THE PharmTech Prep application SHALL provide a Flashcard study mechanic at the route `/study/pharmacology`.

2.2 THE PharmTech Prep application SHALL load a deck of flashcard mock data, where each card contains Brand Name, Generic Name, Drug Class, and Indication fields.

2.3 WHEN a user starts a flashcard session, THE PharmTech Prep application SHALL present one card at a time with a configurable hidden field (selected before the session begins); the hidden field selection SHALL be locked for the duration of the session and can only be changed by restarting.

2.4 WHEN a user clicks the card or a "Reveal" button, THE PharmTech Prep application SHALL flip the card and display the hidden field.

2.5 WHEN a user advances to the next card, THE PharmTech Prep application SHALL display the subsequent card with the same hidden-field configuration and reset to the hidden state.

2.6 THE PharmTech Prep application SHALL display a progress indicator showing the current card number and total deck size.

2.7 WHEN the last card in the deck has been viewed, THE PharmTech Prep application SHALL display a session-complete message and offer an option to restart the deck.

2.8 WHEN the user restarts the deck, THE application SHALL return to field selection and begin the next session with the first card unrevealed.

---

### Requirement 3: Pharmacy Math Problem Generator

**User Story:** As a student, I want to solve randomized pharmacy math problems with step-by-step dimensional analysis guidance so I can build calculation confidence.

#### Acceptance Criteria

3.1 THE PharmTech Prep application SHALL provide a Math Problem Generator mechanic at the route `/study/math`.

3.2 WHEN a user requests a new problem, THE PharmTech Prep application SHALL generate a parameterized pharmacy math problem by randomizing numeric values within clinically plausible ranges from a set of problem templates.

3.3 THE PharmTech Prep application SHALL display the problem statement, unit labels, and an answer input field.

3.4 WHEN a user submits an answer, THE PharmTech Prep application SHALL evaluate the submission against the calculated correct answer within the problem's declared tolerance value and indicate whether it is correct or incorrect.

3.5 WHEN the user requests to see the solution, THE PharmTech Prep application SHALL reveal a step-by-step dimensional analysis breakdown showing each conversion step and the final answer.

3.6 IF a user submits a non-numeric value, THEN THE PharmTech Prep application SHALL display an inline validation error and SHALL NOT evaluate the submission.

3.7 THE application SHALL trim surrounding whitespace and accept finite, nonnegative decimal numbers, including integers. Empty input, negative values, malformed decimals, exponent notation and trailing units SHALL trigger the validation behavior in 3.6.

3.8 Each template SHALL declare parameter ranges, rounding instructions and a finite nonnegative absolute tolerance in the answer unit. THE application SHALL show the required precision before submission and accept answers at both tolerance boundaries.

---

### Requirement 4: Sig & Order Entry Decoder

**User Story:** As a student, I want to decode mock prescription Sigs and spot errors on a simulated order screen so I can practice interpreting real pharmacy instructions.

#### Acceptance Criteria

4.1 THE PharmTech Prep application SHALL provide a Sig & Order Entry mechanic at the route `/study/sig`.

4.2 THE PharmTech Prep application SHALL present a mock prescription label or order entry screen using realistic Sig abbreviations drawn from mock data.

4.3 WHEN a user is presented with a translation exercise, THE PharmTech Prep application SHALL prompt the user to type a plain-English translation of the Sig.

4.4 WHEN a user submits a translation, THE PharmTech Prep application SHALL reveal the correct plain-English translation side-by-side with the user's input, and prompt the user to self-grade their response as correct or incorrect before advancing.

4.5 WHERE a mock order contains an intentional error, THE PharmTech Prep application SHALL present a "spot the error" variant in which the user clicks the erroneous field on the prescription label before the answer is revealed.

4.6 WHEN an answer is revealed, THE PharmTech Prep application SHALL display a brief explanation of each abbreviation used in the Sig.

4.7 Each spot-error order SHALL supply the patient, prescriber, drug, quantity and Sig, one target field, and an explanation. THE application SHALL grade the submitted field against that target and reveal the target and explanation only after submission. The set SHALL exercise at least two distinct target fields.

4.8 THE application SHALL block empty or whitespace-only translations and spot-error submissions without a selected field. Only translation exercises SHALL require self-grading.

---

### Requirement 5: Federal Law & Thresholds Comparison Drills

**User Story:** As a student, I want to practice distinguishing federal pharmacy law rules side-by-side so I can memorize thresholds, schedules, and form requirements.

#### Acceptance Criteria

5.1 THE PharmTech Prep application SHALL provide a Federal Law drill mechanic at the route `/study/federal-law`.

5.2 THE PharmTech Prep application SHALL present pairs of related rules (e.g., C-II vs. C-III–V requirements, DEA Form 222 vs. DEA Form 106) in a side-by-side comparison layout.

5.3 WHEN a user is shown a rule-pair drill, THE PharmTech Prep application SHALL hide one or more values and prompt the user to fill in the blanks before revealing the correct answers.

5.4 WHEN a user submits an answer for a blank, THE PharmTech Prep application SHALL normalize both the user input and the correct answer (lowercase, trimmed whitespace) before comparison, then indicate correct or incorrect and reveal the correct value.

5.5 WHEN all blanks in a drill have been answered, THE PharmTech Prep application SHALL offer a "Next Drill" option to advance to the next rule pair.

5.6 THE PharmTech Prep application SHALL draw rule-pair content from mock data covering at minimum: controlled substance schedules, DEA form requirements, and refill limits.

5.7 Each rule pair SHALL designate at least one blank in its data. THE application SHALL keep those blanks fixed throughout the drill.

5.8 THE application SHALL reject whitespace-only submissions, accept the canonical value or an explicitly listed alias using the normalization in 5.4, and lock each blank after grading. An incorrect submission SHALL count as answered.

---

### Requirement 6: Role-Boundary & Safety Case Vignettes

**User Story:** As a student, I want to read short clinical scenarios and answer multiple-choice questions with per-distractor explanations so I can understand why each wrong answer is wrong.

#### Acceptance Criteria

6.1 THE PharmTech Prep application SHALL provide a Case Vignette mechanic at the route `/study/case-vignette`.

6.2 THE PharmTech Prep application SHALL present one case vignette at a time, displaying a scenario stem and four answer choices drawn from mock data.

6.3 WHEN a user selects an answer choice, THE PharmTech Prep application SHALL reveal whether the selection is correct or incorrect and display an explanation for every answer choice, including why each distractor is wrong.

6.4 THE PharmTech Prep application SHALL visually distinguish correct answer choices from incorrect choices after the answer is revealed (e.g., green vs. red highlighting).

6.5 WHEN a user advances after answering, THE PharmTech Prep application SHALL display the next vignette.

6.6 WHEN all vignettes in the set have been completed, THE PharmTech Prep application SHALL display a session summary showing the number of correct answers and percentage score for the current session only.

6.7 THE application SHALL lock the first selection per vignette, count it once even on repeated activation, and display 100 times the correct count divided by the set size, rounded to one decimal place.

---

### Requirement 7: Mock Data Layer

**User Story:** As a developer, I want all study mechanics to draw from a local mock data module so the UI is fully functional without a backend.

#### Acceptance Criteria

7.1 THE PharmTech Prep application SHALL include a mock data module (e.g., `src/data/`) containing typed data for each study mechanic.

7.2 THE PharmTech Prep application SHALL define TypeScript interfaces or type aliases for each data model (Flashcard, MathProblemTemplate, SigEntry, LawRulePair, CaseVignette).

7.3 THE PharmTech Prep application SHALL include a minimum of 10 mock entries per study mechanic to allow meaningful practice sessions.

7.4 IF the mock data module is updated, THEN THE PharmTech Prep application SHALL continue to function correctly without changes to any page or component.

7.5 Automated data checks SHALL report duplicate IDs within a collection, missing required values, invalid spot-error targets, drills without blanks, and vignettes without exactly four uniquely identified choices, one correct answer and an explanation per choice. Failures SHALL identify the affected collection and entry.

7.6 IF a collection is empty, THE corresponding study page SHALL display "No content available" and a path home without accessing a missing entry or computing a score.

---

### Requirement 8: Educational Content Review

**User Story:** As a student, I want to know that the practice material has been checked against identifiable sources.

#### Acceptance Criteria

8.1 Each entry or template SHALL link by ID to a review record with an authoritative source, a specific section or locator, a review date, a reviewer and the applicable exam outline version and objective.

8.2 Before release, reviewers SHALL verify medication associations, Sig interpretations and intentional errors, federal rules and effective dates, and every case answer and explanation. The review record SHALL identify the content revision reviewed and the outcome.

8.3 Each math template SHALL have an independent calculation check using its numeric inputs, units and rounding rule. Tests SHALL cover range endpoints, generated examples, both tolerance boundaries and values just outside each boundary.

8.4 WHEN a discrepancy is reported or a relevant source changes, maintainers SHALL flag affected IDs, exclude unresolved items from release, and record the correction and renewed review before restoring them.

---

### Requirement 9: Accessible Interaction

**User Story:** As a student using a keyboard or screen reader, I want to complete every study mode independently.

#### Acceptance Criteria

9.1 THE application SHALL support every action by keyboard, with visible focus, logical traversal and no keyboard traps.

9.2 Each interactive control SHALL have an accessible name. Screen readers SHALL receive the current question or card context when advancing, and hidden answers SHALL remain inaccessible until revealed.

9.3 THE application SHALL convey grading and validation in text, associate errors with their inputs and announce feedback to screen readers without relying on color.

9.4 WHEN reduced motion is requested, THE application SHALL reveal flashcard answers without rotation or animated transitions.

---

### Requirement 10: Session Lifecycle

**User Story:** As a student, I want a predictable fresh start when I return to a practice mode.

#### Acceptance Criteria

10.1 WHEN the user restarts, reloads or leaves and reopens a study route, THE application SHALL reset progress, scores, answers, revealed solutions and feedback to the mode's initial state.

10.2 WHEN advancing within a session, THE application SHALL retain session settings and accumulated scores while clearing the previous item's input, selection, grading and reveal state.

---

## Glossary

| Term | Definition |
|------|-----------|
| **PharmTech Prep** | The application being built |
| **PTCB** | Pharmacy Technician Certification Board, the body that administers the certification exam |
| **Study Mechanic** | A mode-specific UI and interaction pattern designed to help users practice a particular question archetype |
| **Flashcard** | A two-sided card UI that reveals hidden information on user action |
| **Sig** | Latin abbreviation instructions on a prescription (e.g., "1 tab PO QID") |
| **Sig Decoder** | The study mechanic for practicing prescription/order-entry interpretation |
| **Parameterized Problem** | A math problem whose numeric values are randomized on each generation |
| **Dimensional Analysis** | A step-by-step unit-conversion technique used to solve pharmacy math problems |
| **Controlled Substance Schedule** | DEA classification (C-I through C-V) indicating a drug's abuse potential and legal restrictions |
| **Case Vignette** | A short clinical scenario presented to the user as the stem of a role-boundary or safety question |
| **Distractor** | An incorrect answer choice in a multiple-choice question |
| **Mock Data** | Hardcoded or locally generated data used in place of a live API |
| **Session** | One run of a study mode, ending on restart, reload or departure from the study route |
| **Dashboard** | The application home screen listing all available study mechanics |
