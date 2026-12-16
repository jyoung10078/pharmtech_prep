-- No references to accounts or submitted study material.
create table reporting.page_views (
  visitor uuid not null,
  view_id uuid not null,
  visit uuid not null,
  page text not null check (page in ('/','/study','/study/math','/study/sig','/study/federal-law',
    '/study/case-vignette','/study/pharmacology','/sign-in','/sign-up','/dashboard','/profile','/settings','/progress')),
  source text not null check (source in ('direct','internal','search','social','external')),
  screen text not null check (screen in ('small','medium','large')),
  viewed_at timestamptz not null default now(),
  visible_seconds integer not null check (visible_seconds between 0 and 86400),
  scroll_percent integer not null check (scroll_percent between 0 and 100),
  primary key(visitor,view_id)
);
revoke all on reporting.page_views from public, anon, authenticated;
create index page_views_time on reporting.page_views(viewed_at);

create function public.record_view(browser_id uuid, event_id uuid, visit_id uuid, route text,
  channel text, viewport text, seconds_visible integer, depth integer)
returns void language plpgsql security definer set search_path = '' as $$
begin
  -- A page can send several checkpoints. Late arrivals must never reduce totals.
  insert into reporting.page_views as v
    (visitor,view_id,visit,page,source,screen,visible_seconds,scroll_percent)
  values(browser_id,event_id,visit_id,route,channel,viewport,seconds_visible,depth)
  on conflict(visitor,view_id) do update set
    visible_seconds = greatest(v.visible_seconds,excluded.visible_seconds),
    scroll_percent = greatest(v.scroll_percent,excluded.scroll_percent)
  where v.page=excluded.page and v.visit=excluded.visit;
end;
$$;
create function public.forget_browser(browser_id uuid) returns void language sql
security definer set search_path = '' as $$
  delete from reporting.page_views where visitor=browser_id;
$$;
revoke all on function public.record_view, public.forget_browser from public;
grant execute on function public.record_view, public.forget_browser to anon,authenticated;

create function public.traffic_report() returns jsonb language plpgsql stable
security definer set search_path = '' as $$
begin
  if not exists (select from reporting.operators where id=auth.uid()) then return null; end if;
  return (
    with views as (
      select * from reporting.page_views where viewed_at >= now()-interval '30 days'
    ), visits as (
      select visitor,visit,min(viewed_at) started,
        (array_agg(source order by viewed_at))[1] channel,
        (array_agg(page order by viewed_at))[1] entry,
        (array_agg(page order by viewed_at desc))[1] exit_page,
        (array_agg(page order by viewed_at))[1:6] journey,
        count(*) n, bool_or(page like '/study/%') practiced
      from views group by visitor,visit
    ), pages as (
      select page,count(*) hits,count(distinct visitor) browsers,
        round(avg(visible_seconds)) seconds,round(avg(scroll_percent)) depth,
        (select count(*) from visits where entry=page) entries,
        (select count(*) from visits where exit_page=page) exits
      from views group by page
    )
    select jsonb_build_object(
      'browsers',(select count(distinct visitor) from views),
      'returning',(select count(*) from (select visitor from visits group by visitor having count(*)>1) r),
      'visits',(select count(*) from visits),
      'views',(select count(*) from views),
      'single',(select count(*) from visits where n=1),
      'study',(select count(*) from visits where practiced),
      'pages',(select jsonb_agg(to_jsonb(p) order by hits desc) from pages p),
      'sources',(select jsonb_object_agg(channel,total) from (select channel,count(*) total from visits group by channel) s),
      'screens',(select jsonb_object_agg(screen,total) from (select screen,count(*) total from views group by screen) s),
      'days',(select jsonb_agg(to_jsonb(d) order by visit_date desc) from
        (select (viewed_at at time zone 'UTC')::date as visit_date,count(*) hits,count(distinct visitor) browsers from views group by 1) d),
      'paths',(select jsonb_agg(to_jsonb(path)) from
        (select journey,count(*) total from visits group by journey order by total desc limit 10) path)
    )
  );
end;
$$;
revoke all on function public.traffic_report from public,anon;
grant execute on function public.traffic_report to authenticated;

create extension if not exists pg_cron;
select cron.schedule('pharmtech-prep-expire-traffic','17 3 * * *',
  $job$delete from reporting.page_views where viewed_at < now()-interval '90 days'$job$);
