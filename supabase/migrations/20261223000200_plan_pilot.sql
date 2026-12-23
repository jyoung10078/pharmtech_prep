create table reporting.plan_events (
 visitor uuid not null, preview uuid not null,
 stage text not null check(stage in ('impression','interest','started')),
 occurred_at timestamptz not null default now(),
 primary key(visitor,preview,stage)
);
revoke all on reporting.plan_events from public,anon,authenticated;
create function public.record_plan_event(browser_id uuid, preview_id uuid, milestone text)
returns void language sql security definer set search_path = '' as $$
  insert into reporting.plan_events(visitor,preview,stage)
    values(browser_id,preview_id,milestone) on conflict do nothing;
$$;
revoke all on function public.record_plan_event from public;
grant execute on function public.record_plan_event to anon,authenticated;
create or replace function public.forget_browser(browser_id uuid) returns void language sql
security definer set search_path = '' as $$
  delete from reporting.plan_events where visitor=browser_id;
  delete from reporting.practice_events where visitor=browser_id;
  delete from reporting.page_views where visitor=browser_id;
$$;
select cron.schedule('studybuddy-expire-plan','17 3 * * *',
  $job$delete from reporting.plan_events where occurred_at < now()-interval '90 days'$job$);
