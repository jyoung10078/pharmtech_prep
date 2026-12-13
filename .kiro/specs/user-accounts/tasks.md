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
