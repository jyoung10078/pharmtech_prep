# Account architecture

Next.js renders the public shell and streams account UI inside Suspense. The app uses Supabase exclusively on the server with the publishable key and request-specific HTTP-only cookies. Proxy refreshes sessions. Protected reads and mutations independently verify the user. The navigation link is presentation only. Never cache a profile across users.

Email verification, recovery and optional Google OAuth use PKCE through /auth/callback. Redirects use a configured site origin and fixed destinations. Verification links must open in the browser that began the flow. Sign-out is local to this browser.

The [migration](../../../supabase/migrations/20261212000100_accounts.sql) creates one profiles row per auth.users identity, including existing identities. Preferences live on that row for the first release. Column grants and row policies restrict edits. The deletion function derives its target from the caller. No service-role key is needed in Next.js.

## Proposed study persistence

- study_sessions stores UUID, owner, mode, start and finish times, duration and unique import identifier per owner.
- study_attempts references a session and stores sequence number, content ID and version, grading method, nullable result and response time. Enforce unique sequence per session.
- bookmarks stores a unique owner, mode and content ID combination.

Use cascading deletion and ownership policies, including parent session checks for attempts. Validate inputs on the server. Keep practice content in local modules. Avoid saving free-form student responses. Resolve timezone and scoring conventions before aggregating history.
