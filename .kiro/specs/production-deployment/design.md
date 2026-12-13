# Deployment design

Use the Next.js preset at the repository root. Start with a CLI preview from the reviewed checkout. Do not assume the GitHub default branch is a safe production release. Avoid automatic production deployment while the beta is private.

## Guest preview

Run `npx vercel whoami` and confirm the intended team and plan. Create or link the beta project and inspect its protection settings. Run `npx vercel deploy` without the production flag. Check the generated URL in a signed-out browser before sharing. Standard Protection leaves production domains public. The noindex header only discourages indexing.

## Account-enabled beta

Use a stable protected preview alias. Configure the preview environment with SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SITE_URL (exact HTTPS origin without trailing slash), and GOOGLE_SIGN_IN=false. The app checks the request origin against SITE_URL. Apply the four migrations in chronological order to a dedicated hosted test database, following the [Supabase runbook](../../../supabase/README.md). Confirm pg_cron is available, configure SMTP, and test both callback URLs. Redeploy after changing variables. Use the stable alias for all account tests.

## Recovery

Keep the previous protected deployment URL and commit ID. Revert traffic to a tested compatible preview if verification fails. Review migration compatibility and take a database backup before schema changes. Never reset a shared database to roll back a web deployment.
