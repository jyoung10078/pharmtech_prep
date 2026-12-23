create table reporting.practice_events (
  visitor uuid not null,
  visit uuid not null,
  run uuid not null,
  mode text not null check(mode in ('math','sig','pharmacology','federal-law','case-vignette')),
  stage text not null check(stage in ('start','answer','complete')),
  occurred_at timestamptz not null default now(),
  primary key(visitor,run,stage)
);
revoke all on reporting.practice_events from public,anon,authenticated;
create index practice_visits on reporting.practice_events(visitor,visit);
create index browser_visits on reporting.page_views(visitor,viewed_at);

create function public.record_practice(browser_id uuid, visit_id uuid, run_id uuid,
  subject text, milestone text) returns void language sql security definer set search_path = '' as $$
  insert into reporting.practice_events(visitor,visit,run,mode,stage)
  values(browser_id,visit_id,run_id,subject,milestone)
  on conflict do nothing;
$$;
revoke all on function public.record_practice from public;
grant execute on function public.record_practice to anon,authenticated;

create or replace function public.forget_browser(browser_id uuid) returns void language sql
security definer set search_path = '' as $$
  delete from reporting.practice_events where visitor=browser_id;
  delete from reporting.page_views where visitor=browser_id;
$$;

create function public.search_practice_report() returns jsonb language plpgsql stable
security definer set search_path = '' as $$
begin
  if not exists(select from reporting.operators where id=auth.uid()) then return null; end if;
  return (
    with landings as (
      select distinct on (visitor,visit) visitor,visit,page,source,viewed_at
      from reporting.page_views order by visitor,visit,viewed_at,view_id
    ), search_visits as (
      select l.*,
        viewed_at <= now()-interval '7 days' as mature,
        exists(select from reporting.page_views r where r.visitor=l.visitor and r.visit<>l.visit
          and r.viewed_at>l.viewed_at and r.viewed_at<=l.viewed_at+interval '7 days') as returned
      from landings l where source='search' and viewed_at>=now()-interval '30 days'
    ), funnel as (
      select s.page,s.visitor,s.visit,s.mature,s.returned,
        bool_or(e.stage='start') started,bool_or(e.stage='answer') answered,
        bool_or(e.stage='complete') completed
      from search_visits s left join reporting.practice_events e using(visitor,visit)
      group by s.page,s.visitor,s.visit,s.mature,s.returned
    ), totals as (
      select page,count(*) visits,count(*) filter(where started) starts,
        count(*) filter(where answered) answers,count(*) filter(where completed) completions,
        count(*) filter(where mature) eligible,count(*) filter(where mature and returned) returns
      from funnel group by page
    ) select coalesce(jsonb_agg(to_jsonb(t) order by visits desc,page),'[]'::jsonb) from totals t
  );
end;
$$;
revoke all on function public.search_practice_report from public,anon;
grant execute on function public.search_practice_report to authenticated;

select cron.schedule('studybuddy-expire-practice','17 3 * * *',
  $job$delete from reporting.practice_events where occurred_at < now()-interval '90 days'$job$);
