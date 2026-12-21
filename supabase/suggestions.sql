-- Tibia Bounty Tracker: suggestion box on the About page.
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Visitors can only SEND a suggestion. Nobody can read, change or delete them through the site;
-- you read them in Supabase: Table Editor > suggestions.

create table if not exists public.suggestions (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  message    text not null check (char_length(message) between 3 and 1000),
  nick       text check (nick is null or char_length(nick) <= 40),
  lang       text check (lang is null or char_length(lang) <= 5)
);

alter table public.suggestions enable row level security;

-- Only insert, only these three columns. No select, update or delete for visitors.
revoke all on public.suggestions from anon, authenticated;
grant insert (message, nick, lang) on public.suggestions to anon, authenticated;

drop policy if exists "anyone can send" on public.suggestions;
create policy "anyone can send" on public.suggestions for insert to anon, authenticated with check (true);
