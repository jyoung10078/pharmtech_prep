-- Membership is provisioned only by a database operator, never by a profile edit.
create table reporting.operators (
  id uuid primary key references public.profiles(id) on delete cascade
);
revoke all on reporting.operators from public,anon,authenticated;

create function public.usage_report() returns jsonb language plpgsql stable
security definer set search_path = '' as $$
begin
  if not exists (select from reporting.operators where id=auth.uid()) then
    return null;
  end if;
  return jsonb_build_object(
    'usage',(select to_jsonb(u) from reporting.usage u),
    'modes',(select jsonb_object_agg(mode,n) from (
      select mode,count(*) as n from public.study_sessions group by mode
    ) m),
    'missed',(select jsonb_agg(to_jsonb(m)) from (
      select * from reporting.subjects where misses>0 order by misses desc limit 10
    ) m),
    'activated',(select count(distinct user_id) from public.study_attempts),
    'returning',(select count(*) from (
      select user_id from public.study_attempts
      group by user_id having max(recorded_at)-min(recorded_at)>=interval '7 days'
    ) r)
  );
end;
$$;
revoke execute on function public.usage_report() from public,anon;
grant execute on function public.usage_report() to authenticated;
