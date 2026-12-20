-- Tibia Bounty Tracker: cloud copy of each user's tasks.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

-- One row per account. "rows" holds the same list the site keeps in the browser (bounty-v1).
create table if not exists public.user_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  rows       jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Every save gets a fresh timestamp from the server, so devices can tell which copy is newer.
create or replace function public.touch_user_data() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists user_data_touch on public.user_data;
create trigger user_data_touch before insert or update on public.user_data
  for each row execute function public.touch_user_data();

-- Row Level Security: each person can only read and write their own row.
alter table public.user_data enable row level security;

-- The project does not expose new tables by itself, so open this one to signed-in users only (RLS still limits them to their own row).
revoke all on public.user_data from anon;
grant select, insert, update, delete on public.user_data to authenticated;

drop policy if exists "own row: read"   on public.user_data;
drop policy if exists "own row: insert" on public.user_data;
drop policy if exists "own row: update" on public.user_data;
drop policy if exists "own row: delete" on public.user_data;
create policy "own row: read"   on public.user_data for select using (auth.uid() = user_id);
create policy "own row: insert" on public.user_data for insert with check (auth.uid() = user_id);
create policy "own row: update" on public.user_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own row: delete" on public.user_data for delete using (auth.uid() = user_id);

-- "Delete my account" button: removes the login and, through the cascade above, the saved tasks.
create or replace function public.delete_me() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;
