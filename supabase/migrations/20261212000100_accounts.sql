create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text check (length(display_name) <= 60),
  exam_date date,
  experience text check (experience in ('beginner','training','working')),
  goal_minutes integer check (goal_minutes between 1 and 1440),
  timezone text check (length(timezone) <= 80),
  onboarded boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select, update(display_name, exam_date, experience, goal_minutes, timezone, onboarded)
  on public.profiles to authenticated;
create policy own_profile on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy edit_profile on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create function public.initialize_profile() returns trigger language plpgsql
security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;
revoke execute on function public.initialize_profile() from public, anon, authenticated;
create trigger initialize_profile after insert on auth.users
  for each row execute function public.initialize_profile();
insert into public.profiles (id) select id from auth.users on conflict do nothing;

create function public.delete_my_account() returns void language sql
security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid();
$$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
