# Account delivery plan

## Phases 1–3 — Local accounts

- [x] Configure local Supabase Auth, PostgreSQL and Mailpit. Apply profile migration and verify isolation with two identities (1, 4, 5).
- [x] Implement email registration, verification, sign-in, recovery, password update, callback and sign-out. Exercise the full flow with a disposable local account (2, 3).
- [x] Add account navigation, protected dashboard, optional profile setup, editing and deletion. Verify guest redirect, saved profile and deletion (1, 4–6).
- [ ] Configure Google credentials in Supabase and test sign-in, cancellation and returning users (2).
- [ ] Automate browser regression checks for invalid links, expired sessions, skipped onboarding, sign-out, guest access without configuration and narrow screens (1–6).

## Phase 4 — Persistence

- [x] Add migrations, ownership tests and idempotent writes for sessions, attempts and bookmarks (7, 8).
- [x] Instrument all five modes, verify grading categories and test optional guest import across registration (7).

## Phase 5 — Analytics

- [x] Build /progress and extend the dashboard. Test empty history, mixed grading methods, day boundaries and exam dates (8).

- [x] Restrict aggregate usage to reporting operators and test access in SQL (9).

## Phase 6 — Release

- [ ] Configure hosted Supabase, production email delivery, HTTPS origins and allowed redirects. Review retention, deletion safeguards and consent copy. Repeat isolation, recovery and account lifecycle checks on staging before release.
## Study persistence

Each accepted response becomes a study_attempts row. The key combines the account, session UUID, mode, item ID and part. A part identifies a law blank or a flashcard recall field. The first save wins on retries. Sessions start with the first recorded response. The study_sessions view groups those rows. Bookmarks store stable content IDs. Keep IDs stable across editorial changes and assign a new ID for materially different content.

The API accepts client-calculated practice outcomes and validates the authenticated account, mode, item, grading method, part and time bounds. Results are personal learning indicators. Never use them as verified exam scores. Raw translations and user-entered answers stay on the page. Guest responses stay in session storage until the tab closes, the user discards them or the user opts into saving them. Imports use the save date.

Resume reconstructs completed items from saved outcomes. Generated math problems each form a single session. Reopening a math bookmark generates a new example. Tracked time excludes hidden pages and pauses after one minute without interaction. Each response contributes up to one hour. All time belongs to the response date in the current profile zone, default UTC. A streak can end today or yesterday.

The dashboard and progress page derive personal metrics from private rows. The operator-only report reads aggregated counts via usage_report. See the [local runbook](../../../supabase/README.md) for access and tests.
