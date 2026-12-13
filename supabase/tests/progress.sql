begin;
insert into auth.users(id) values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002');
insert into reporting.operators values ('00000000-0000-4000-8000-000000000001');
set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
insert into public.study_attempts(session_id,mode,item,grading,correct,seconds)
select auth.uid(),'math','example','auto',true,10 from generate_series(1,2) on conflict do nothing;
insert into public.bookmarks(mode,item) values ('math','example');
do $$
begin
  if (select count(*) from public.study_attempts)<>1 then raise exception 'Retry counted twice'; end if;
  if public.usage_report()->'usage' is null then raise exception 'Missing operator report'; end if;
  if has_schema_privilege('authenticated','reporting','usage') then raise exception 'Reporting exposed'; end if;
end $$;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000002';
do $$
begin
  if public.usage_report() is not null then raise exception 'Report leak'; end if;
  if exists(select from public.study_sessions) or exists(select from public.bookmarks)
    or exists(select from public.study_attempts) then raise exception 'History visible'; end if;
  delete from public.bookmarks;
  if found then raise exception 'Removed another user bookmark'; end if;
  begin
    insert into public.bookmarks(user_id,mode,item) values ('00000000-0000-4000-8000-000000000001','sig','test');
    raise exception 'Forged bookmark';
  exception when insufficient_privilege then null;
  end;
end $$;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
select public.delete_my_account();
reset role;
do $$
begin
  if exists(select from public.study_attempts where user_id='00000000-0000-4000-8000-000000000001')
    or exists(select from public.bookmarks where user_id='00000000-0000-4000-8000-000000000001')
    then raise exception 'Delete did not cascade'; end if;
end $$;
rollback;
