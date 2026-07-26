-- ═══════════════════════════════════════════════════════════════════════════
-- Hifz Tracker — Supabase schema
-- Run this once in your Supabase project: SQL Editor → New query → paste → Run
-- ═══════════════════════════════════════════════════════════════════════════

-- Public profile / community data (one row per user)
create table if not exists public.profiles (
  id            uuid primary key references auth.users on delete cascade,
  display_name  text not null default '',
  share_streak  boolean not null default false,
  streak        integer not null default 0,
  pages_done    integer not null default 0,
  total_pages   integer not null default 548,
  updated_at    timestamptz not null default now()
);

-- Full tracker state (pages, daily logs, settings) as JSON (one row per user)
create table if not exists public.progress (
  user_id     uuid primary key references auth.users on delete cascade,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

-- ── Row-level security: users can only touch their own rows ────────────────
alter table public.profiles enable row level security;
alter table public.progress enable row level security;

create policy "own profile select" on public.profiles
  for select using (auth.uid() = id);
create policy "own profile insert" on public.profiles
  for insert with check (auth.uid() = id);
create policy "own profile update" on public.profiles
  for update using (auth.uid() = id);

create policy "own progress select" on public.progress
  for select using (auth.uid() = user_id);
create policy "own progress insert" on public.progress
  for insert with check (auth.uid() = user_id);
create policy "own progress update" on public.progress
  for update using (auth.uid() = user_id);

-- ── Auto-create rows when a user signs up ──────────────────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  insert into public.progress (user_id) values (new.id) on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Global community stats (safe to call anonymously) ──────────────────────
-- Returns totals plus the opt-in streak leaderboard. SECURITY DEFINER lets it
-- aggregate across all rows without exposing individual private data.
create or replace function public.get_global_stats()
returns json
language sql
security definer set search_path = public
stable
as $$
  select json_build_object(
    'users',  (select count(*) from public.profiles),
    'pages',  (select coalesce(sum(pages_done), 0) from public.profiles),
    'leaders',(select coalesce(json_agg(row_to_json(l)), '[]'::json) from (
                 select display_name, streak, pages_done
                 from public.profiles
                 where share_streak = true
                   and display_name <> ''
                   and (streak > 0 or pages_done > 0)
                 order by streak desc, pages_done desc
                 limit 20) l)
  );
$$;

grant execute on function public.get_global_stats() to anon, authenticated;
