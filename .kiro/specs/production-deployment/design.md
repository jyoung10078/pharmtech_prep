# Deployment design

Use the Next.js preset at the repository root. Start with a CLI preview from the reviewed checkout. Do not assume the GitHub default branch is a safe production release. Avoid automatic production deployment while the beta is private.

## Guest preview

Run `npx vercel whoami` and confirm the intended team and plan. Create or link the beta project and inspect its protection settings. Run `npx vercel deploy` without the production flag. Check the generated URL in a signed-out browser before sharing. Standard Protection leaves production domains public. The noindex header only discourages indexing.

## Account-enabled beta

The first production deployment contains only an empty 404 response with domain assignment skipped. Keep application deployments on Preview. The current [protected preview](https://study-buddy-pharmtech-ax6gd3rtk-jyoung10078s-projects.vercel.app) uses the generated Vercel URL. The app derives the HTTPS origin from VERCEL_URL in preview unless SITE_URL is explicitly configured. Preview variables include SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY and GOOGLE_SIGN_IN=false. Never upload admin or database credentials.

After each new preview, update the hosted Supabase site URL and both allowed callbacks (/auth/callback and /auth/callback?reset=1) to the exact preview origin before testing email links. Preserve the local config for localhost. Apply pending migrations to the beta project and follow the [Supabase runbook](../../../supabase/README.md). Verify delivery through custom SMTP before inviting external students.

## Recovery

Keep the previous protected deployment URL and commit ID. Revert traffic to a tested compatible preview if verification fails. Review migration compatibility and take a database backup before schema changes. Never reset a shared database to roll back a web deployment.
