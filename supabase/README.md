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
