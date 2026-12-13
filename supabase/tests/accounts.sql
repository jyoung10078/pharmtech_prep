-- Run against the local Supabase database. All changes are rolled back.
begin;
insert into auth.users (id) values
  ('00000000-0000-4000-8000-000000000001'),
  ('00000000-0000-4000-8000-000000000002');
set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
do $$
begin
  if (select count(*) from public.profiles) <> 1 then raise exception 'Unexpected profile visibility'; end if;
  update public.profiles set display_name = 'Test' where id = auth.uid();
  if not found then raise exception 'Own profile update failed'; end if;
  update public.profiles set display_name = 'Other' where id = '00000000-0000-4000-8000-000000000002';
  if found then raise exception 'Cross-account update allowed'; end if;
  perform public.delete_my_account();
  if exists (select from public.profiles) then raise exception 'Profile survived deletion'; end if;
end;
$$;
reset role;
do $$
begin
  if not exists (select from public.profiles where id = '00000000-0000-4000-8000-000000000002')
    then raise exception 'Other account removed'; end if;
  if has_table_privilege('anon','public.profiles','SELECT') or
    has_function_privilege('anon','public.delete_my_account()','EXECUTE')
    then raise exception 'Guest privileges too broad'; end if;
end;
$$;
rollback;
