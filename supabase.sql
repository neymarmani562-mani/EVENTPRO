-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table public.records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  collection text not null check (collection in ('bookings','customers','payments','vendors')),
  data jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index on public.records (user_id, collection);

alter table public.records enable row level security;

create policy "own records select" on public.records for select using (auth.uid() = user_id);
create policy "own records insert" on public.records for insert with check (auth.uid() = user_id);
create policy "own records delete" on public.records for delete using (auth.uid() = user_id);
