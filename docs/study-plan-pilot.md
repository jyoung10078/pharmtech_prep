# Optional premium study plan pilot

Apply the traffic, practice_events and unknown_source migrations before the plan migration. Leave STUDY_PLAN_PILOT unset until the owner approves the experiment and analytics disclosure. Before rollout, verify in staging with a signed-in test account that both progress surfaces recommend the same topic and withdrawal erases analytics and stops tracking without disabling practice. Set it to enabled on the server and redeploy for 28 days. Record the UTC launch date. Unset and redeploy to stop or roll back immediately. Keep deletion and retention running.

Both progress surfaces use the same authenticated rows ordered newest first. Count the most recent ten automatically graded or self-rated responses per topic. Exclude ungraded review. Require three responses and favor lowest proportion correct, then larger sample, then alphabetical mode ID. Offer math as a starter when no topic qualifies. This ranks study activity only.

Count one impression per mounted signed-in preview with analytics consent, one voluntary interest signal and one matching practice start within a minute of following its link in the same tab. No topic, grade, account or contact field accompanies a plan event. Consent refusal leaves recommendations and practice available. Events can be dropped, and anonymous browsers can share devices or revisit. Interpret as directional interest, never a purchase commitment.

After 28 days use the following aggregate as a database operator, binding $1 to launch time. Divide each numerator by impressions. With fewer than 200 impressions, call the result inconclusive. Otherwise continue to discovery only if interest reaches 10% and starts reach 20%. Otherwise stop. This experiment does not enable billing.

```sql
with previews as (
 select visitor,preview,bool_or(stage='interest') interested,bool_or(stage='started') started
 from reporting.plan_events
 where occurred_at >= $1::timestamptz and occurred_at < $1::timestamptz + interval '28 days'
 group by visitor,preview having bool_or(stage='impression')
)
select count(*) impressions, count(*) filter(where interested) interests,
 count(*) filter(where started) starts from previews;
```
