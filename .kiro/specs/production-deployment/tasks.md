# Beta release checklist

- [x] Exclude local environment files, Supabase state and internal planning files from CLI uploads.
- [x] Configure response headers and preview indexing preferences.
- [x] Validate a fresh, credential-free build, guest route rendering and preview headers.
- [x] Confirm Vercel identity, eligible plan, selected team and deployment protection.
- [x] Deploy preview, confirm signed-out access is blocked and test authenticated preview access.
- [x] Provision isolated hosted Supabase, apply the four migrations, verify cleanup job and configure preview credentials.
- [x] Configure hosted Auth for the generated preview URL and exact callbacks.
- [x] Verify all five modes, sign-in, consent decline, progress persistence and test account deletion. Revoke temporary verification access.

## Before inviting students

- [ ] Configure custom SMTP for external testers. Verify email confirmation and recovery from the protected preview.
- [ ] Enable Google sign-in in Supabase and Vercel Preview. Test first sign-in, cancellation and returning users as described in the [account plan](../user-accounts/tasks.md).
- [ ] Confirm the owner's verified PharmTech Prep account UUID and grant reporting access using the [operator runbook](../../../supabase/README.md). Verify the owner can open /admin and ordinary users cannot.
- [ ] Verify account lifecycle, permissions, progress, analytics consent and erasure on staging.
- [ ] Review educational content against authoritative sources and resolve errors before inviting students.
- [ ] Review privacy disclosures, consent, retention and deletion against the deployed behavior.
- [ ] Verify backups, test a restore and check rate limits.
