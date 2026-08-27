-- Реакції на новину (fire / clap / wow / angry). Один користувач — одна реакція на новину.

create table if not exists public.apxf1_news_reactions (
  news_key text not null,
  user_id uuid not null references public.apxf1_profiles (id) on delete cascade,
  reaction text not null check (reaction in ('fire', 'clap', 'wow', 'angry')),
  created_at timestamptz not null default now(),
  primary key (news_key, user_id)
);

create index if not exists apxf1_news_reactions_news_idx
  on public.apxf1_news_reactions (news_key);

alter table public.apxf1_news_reactions enable row level security;

drop policy if exists "apxf1_news_reactions_select_all" on public.apxf1_news_reactions;
create policy "apxf1_news_reactions_select_all"
  on public.apxf1_news_reactions for select
  to anon, authenticated
  using (true);

drop policy if exists "apxf1_news_reactions_insert_own" on public.apxf1_news_reactions;
create policy "apxf1_news_reactions_insert_own"
  on public.apxf1_news_reactions for insert
  to authenticated
  with check (auth.uid() = user_id and public.apxf1_can_write());

drop policy if exists "apxf1_news_reactions_update_own" on public.apxf1_news_reactions;
create policy "apxf1_news_reactions_update_own"
  on public.apxf1_news_reactions for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "apxf1_news_reactions_delete_own" on public.apxf1_news_reactions;
create policy "apxf1_news_reactions_delete_own"
  on public.apxf1_news_reactions for delete
  to authenticated
  using (auth.uid() = user_id or public.apxf1_is_admin());

create or replace view public.apxf1_news_reaction_counts
with (security_invoker = true) as
  select news_key, reaction, count(*)::int as total
  from public.apxf1_news_reactions
  group by news_key, reaction;
