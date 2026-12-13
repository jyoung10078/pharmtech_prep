create table public.study_attempts (
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  session_id uuid not null,
  mode text not null check (mode in ('math','pharmacology','sig','case-vignette','federal-law')),
  item text not null check (length(item) between 1 and 120),
  part text not null default '' check (length(part)<=40),
  grading text not null check (grading in ('auto','self','review')),
  correct boolean,
  seconds integer not null check (seconds between 0 and 3600),
  recorded_at timestamptz not null default now(),
  primary key(user_id,session_id,mode,item,part),
  check ((grading='review') = (correct is null))
);
create index attempts_by_time on public.study_attempts(user_id, recorded_at desc);
create table public.bookmarks (
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  mode text not null check (mode in ('math','pharmacology','sig','case-vignette','federal-law')),
  item text not null check (length(item) between 1 and 120),
  primary key(user_id,mode,item)
);
alter table public.study_attempts enable row level security;
alter table public.bookmarks enable row level security;
revoke all on public.study_attempts,public.bookmarks from anon,authenticated;
grant select,insert on public.study_attempts,public.bookmarks to authenticated;
grant delete on public.bookmarks to authenticated;
create policy own_attempts on public.study_attempts for select to authenticated using (user_id = (select auth.uid()));
create policy log_attempt on public.study_attempts for insert to authenticated with check (user_id = (select auth.uid()));
create policy own_bookmarks on public.bookmarks for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Rollups remain subject to the caller's row policies.
create view public.study_sessions with (security_invoker = true) as
select user_id, session_id, mode, min(recorded_at) as first_answer, max(recorded_at) as last_answer,
  sum(seconds) as study_seconds, count(*) as attempts
from public.study_attempts group by user_id, session_id, mode;
grant select on public.study_sessions to authenticated;

-- Owner-only reporting. No API grants or individual identifiers.
create schema if not exists reporting;
revoke all on schema reporting from public, anon, authenticated;
create view reporting.usage as
select count(distinct user_id) filter(where recorded_at >= now()-interval '1 day') as active_24h,
 count(distinct user_id) filter(where recorded_at >= now()-interval '7 days') as active_7d,
 count(distinct user_id) filter(where recorded_at >= now()-interval '30 days') as active_30d,
 (select count(*) from public.profiles) as registered,
 (select avg(study_seconds) from public.study_sessions) as avg_session_seconds
from public.study_attempts;
create view reporting.subjects as
select mode, item, count(*) as attempts, count(*) filter(where grading='auto' and not correct) as misses
from public.study_attempts group by mode,item;
