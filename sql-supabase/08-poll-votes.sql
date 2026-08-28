-- Голосування спільноти (прогноз на наступний Гран-прі та інші опитування).
-- Один голос на людину в межах одного опитування: unique (poll_key, user_id).
-- Змінити свій вибір можна — це update власного рядка.
-- guest: тільки читання. user/admin: свій голос. admin: може прибрати чужий.

create table if not exists public.apxf1_poll_votes (
  id uuid primary key default gen_random_uuid(),
  poll_key text not null check (char_length(poll_key) between 1 and 64),
  option_id text not null check (char_length(option_id) between 1 and 64),
  user_id uuid not null references public.apxf1_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (poll_key, user_id)
);

create index if not exists apxf1_poll_votes_poll_idx
  on public.apxf1_poll_votes (poll_key);

alter table public.apxf1_poll_votes enable row level security;

drop policy if exists "apxf1_poll_votes_select_all" on public.apxf1_poll_votes;
create policy "apxf1_poll_votes_select_all"
  on public.apxf1_poll_votes for select
  to anon, authenticated
  using (true);

drop policy if exists "apxf1_poll_votes_insert_own" on public.apxf1_poll_votes;
create policy "apxf1_poll_votes_insert_own"
  on public.apxf1_poll_votes for insert
  to authenticated
  with check (auth.uid() = user_id and public.apxf1_can_write());

drop policy if exists "apxf1_poll_votes_update_own" on public.apxf1_poll_votes;
create policy "apxf1_poll_votes_update_own"
  on public.apxf1_poll_votes for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id and public.apxf1_can_write());

drop policy if exists "apxf1_poll_votes_delete_own_or_admin" on public.apxf1_poll_votes;
create policy "apxf1_poll_votes_delete_own_or_admin"
  on public.apxf1_poll_votes for delete
  to authenticated
  using (auth.uid() = user_id or public.apxf1_is_admin());

-- Зведення по опитуванню (читається тими самими правами, що й таблиця).
create or replace view public.apxf1_poll_totals
with (security_invoker = true) as
  select poll_key, option_id, count(*)::int as votes
  from public.apxf1_poll_votes
  group by poll_key, option_id;
