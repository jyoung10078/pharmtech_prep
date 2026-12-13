# Local accounts

Start Docker Desktop, run `npm ci`, then run `npx supabase start`. For a smaller local stack use `npx supabase start -x studio,analytics,vector,realtime,storage-api,imgproxy,edge-runtime,postgres-meta,supavisor`. The initial start applies migrations. Use `npx supabase migration up --local` for later changes.

Use `npx supabase status` to find the API URL and publishable key. Keep the status output private. Add the following to the ignored .env.local file at the project root.

```dotenv
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_PUBLISHABLE_KEY=replace-with-local-publishable-key
SITE_URL=http://localhost:3000
GOOGLE_SIGN_IN=false
```

Run `npm run dev` and open http://localhost:3000/sign-up. Use a test email. Open http://127.0.0.1:54324 in the same browser to follow Mailpit verification and recovery links. Sign in, save a profile, reload, sign out, reset the password and delete only the test account. The library remains public.

Run the database checks from the repository root.

```sh
docker exec -i supabase_db_studybuddy_pharmtech psql -U postgres -v ON_ERROR_STOP=1 < supabase/tests/accounts.sql
```

Use `npx supabase stop` to stop the local services. Never deploy the local credentials. For hosted accounts apply the migration, set the hosted API URL and publishable key, configure email confirmation, minimum password length 10, SMTP and a trusted HTTPS SITE_URL without a trailing slash. Allow /auth/callback and /auth/callback?reset=1 on that origin. Enable Google in Supabase with the provider credentials and register the Supabase callback URL with Google before setting GOOGLE_SIGN_IN=true. Never add the provider secret or database admin key to the web app.

## Progress and operator reporting

After applying the local migrations, verify the time calculations and access controls. The SQL test uses temporary identities and rolls back the transaction.

```sh
node --test tests/metrics.test.mjs
docker exec -i supabase_db_studybuddy_pharmtech psql -U postgres -v ON_ERROR_STOP=1 < supabase/tests/progress.sql
```

The /admin route shows aggregate study activity. Membership starts empty. A trusted database operator can grant access using the intended verified account UUID from Auth. Run the following in the target database after replacing the placeholder.

```sql
insert into reporting.operators (id) values ('<verified-account-uuid>');
```

Revoke by deleting only that UUID from reporting.operators. Ordinary users cannot edit membership. The report measures account activity from saved responses. It does not track anonymous visitors, page views, or subscription payments.

## Optional website analytics

The analytics prompt is available when Supabase and SITE_URL are configured. SITE_URL must exactly match the browser origin. Use the footer preferences to change the choice or remove this browser's data before clearing its cookies. The browser identifier is independent of authentication. Deleting an account removes learning history but cannot identify separate traffic records.

After opt-in, the app records approved route names, a broad referrer category, screen width bucket, server timestamp, random browser and visit identifiers, visible seconds and maximum scroll percentage. A unique page-view ID deduplicates updates. The client checks visibility and sends updates on navigation, tab hiding and at 30-second intervals while visible. The visit cookie renews for 30 minutes per update. Visible time is capped at one day per view. No referrer URLs, query strings, IP addresses, account IDs, form values or raw user agents are stored in the analytics table. Infrastructure request logs are separate.

The operator-only /admin report covers the past 30 days. App routes must also appear in the SQL constraint before they can be tracked. Changes to the route list require updating both. Browser counts are estimates, and opt-outs, tracking blockers, shared devices, and client-submitted data affect the totals. Treat the figures as directional. Configure request limits on the public analytics endpoints before a public launch.

The migration requires pg_cron. Check the studybuddy-expire-traffic job in the target database after deployment. It runs daily at 03:17 database cron time and deletes records older than 90 days. No hosted changes are made by local migration commands.

Run the local tests with these commands.

```sh
node --test tests/traffic.test.mjs
docker exec -i supabase_db_studybuddy_pharmtech psql -U postgres -v ON_ERROR_STOP=1 < supabase/tests/traffic.sql
```
