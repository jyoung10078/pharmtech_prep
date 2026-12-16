# PharmTech Prep accounts

The original UI spec describes guest practice. This feature adds optional accounts. The landing page lives at / and the study library at /study. Account access never gates the five practice modes.

## First release

1. Guests can use the library even without Supabase configuration. Unauthenticated visits to /dashboard, /profile, /settings and /reset-password redirect to /sign-in.
2. Users can register with an email and password of at least ten characters. Verification and recovery emails return to the same browser. Invalid or expired links give a recovery path. Show Google only when configured.
3. A verified user can sign in, reload a protected page, update their password through recovery and sign out of this browser. Credentials stay with Supabase Auth.
4. Each account gets one private profile. Onboarding is optional. Users can skip it or edit display name, exam date, daily minutes, experience and time zone. A saved name and goal appear after reloading the dashboard.
5. A user can only read and edit their own profile. Guests cannot access account rows. Account deletion requires entering the matching email in settings and removes the associated profile.
6. The dashboard links to study, profile and settings. Show only real user data.

## Progress and reporting

7. Store signed-in sessions and attempts across all five modes. Keep ungraded, self-graded and automatically graded outcomes distinct. Guest imports require opt-in and must not duplicate attempts on retries.
8. Offer private bookmarks, history, accuracy by subject, exam countdown and streaks calculated in the selected time zone. Respect account deletion across all tables.

9. Only designated reporting operators may read aggregate usage at /admin. Show unique active accounts over rolling windows and aggregate practice outcomes. Never expose individual activity through the report.
