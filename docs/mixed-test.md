# Mixed practice test release

The candidate adaptations in src/data/mixed-test.ts are withheld. The approvals map is intentionally empty. Under the editorial policy, verify each entire question, distractor and explanation against primary sources, including the underlying content updated in #15. Record real author, scope, title, URL, qualified reviewer and approval date against each mixed question ID only after sign-off. Remove affected approvals whenever material changes. Review the illustrative arithmetic sample with the bank.

Publication requires two approved, distinct questions for each of five topics. Rebuild after review. Check that /ptcb-practice-test now has the canonical link, sample and start button in initial HTML and appears in the sitemap and both entry pages. Smoke-test all ten responses, result explanations, topic links and reset on mobile and keyboard as guest and signed-in student. Before approval use MIXED_TEST_URL against a local build to verify withholding.

Apply mixed_traffic after the practice events migration. Each Start or Try again begins a fresh run, submitting a valid selection marks the first response once, and submission ten marks completion. The form never writes study attempts. Roll back publication by removing approvals and rebuilding.

For integration checks, set MIXED_TEST_URL to the withheld build and MIXED_FIXTURE_URL to an isolated test server with synthetic questions covering every topic. Run `node --test tests/mixed-test.test.mjs`. The fixture must stay outside the deployed app. Reserve the `mixed-` namespace for adaptations. Do not change source IDs or reuse source approvals from #28.
