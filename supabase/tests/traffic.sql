begin;
insert into auth.users(id) values ('00000000-0000-4000-8000-000000000001');
do $$ begin
 if has_table_privilege('anon','reporting.page_views','select') or has_function_privilege('anon','public.traffic_report()','execute') then raise exception 'Guest read access'; end if;
end $$;
set local role anon;
do $$
declare
 b uuid := gen_random_uuid();
 v uuid := gen_random_uuid();
 e uuid := gen_random_uuid();
begin

 perform public.record_view(b,e,v,'/','direct','large',6,50);
 perform public.record_view(b,e,v,'/','direct','large',2,10);
 perform public.record_view(b,gen_random_uuid(),v,'/study','internal','large',0,0);
 perform set_config('test.browser',b::text,true);
 begin
   perform public.record_view(b,gen_random_uuid(),v,'/sign-in?email=foo','social','large',0,0);
   raise exception 'Unsafe path';
 exception when check_violation then null; end;
end $$;
reset role;
do $$
begin
 if (select count(*) from reporting.page_views where visitor=current_setting('test.browser')::uuid)<>2 or
    (select max(visible_seconds) from reporting.page_views where visitor=current_setting('test.browser')::uuid)<>6
    then raise exception 'View deduplication failed'; end if;
end $$;
set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
do $$ begin
 if public.traffic_report() is not null then raise exception 'Report leaked'; end if;
end $$;
reset role;
insert into reporting.operators values ('00000000-0000-4000-8000-000000000001');
set local role authenticated;
do $$ begin
 if coalesce((public.traffic_report()->>'views')::integer,0)<2 then raise exception 'Report empty'; end if;
end $$;
reset role;
do $$
declare
 b uuid := current_setting('test.browser')::uuid;
 v uuid := gen_random_uuid();
begin
 perform public.record_view(b,gen_random_uuid(),v,'/study/math/days-supply','search','large',0,0);
 perform public.record_practice(b,v,gen_random_uuid(),'math','start');
 if not exists (select from jsonb_array_elements(public.search_practice_report()) as landing
    where landing->>'page'='/study/math/days-supply' and (landing->>'starts')::int>0)
    then raise exception 'Topic practice attribution failed'; end if;
 perform public.record_view(b,gen_random_uuid(),gen_random_uuid(),'/study/math/mg-to-mcg','unknown','large',0,0);
 perform public.record_view(b,gen_random_uuid(),gen_random_uuid(),'/study/math/iv-flow-rate','unknown','large',0,0);
end $$;
set local role anon;
select public.forget_browser(current_setting('test.browser')::uuid);
reset role;
do $$ begin
 if exists(select from reporting.page_views where visitor=current_setting('test.browser')::uuid) then raise exception 'Erase failed'; end if;
end $$;
rollback;
