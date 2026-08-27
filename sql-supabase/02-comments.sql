-- Коментарі до новин. news_key — стабільний id новини з RSS-стрічки.
-- guest: тільки читання. user: свої записи. admin: редагує/видаляє будь-які.

create table if not exists public.apxf1_comments (
  id uuid primary key default gen_random_uuid(),
  news_key text not null,
  news_title text,
  news_url text,
  user_id uuid not null references public.apxf1_profiles (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists apxf1_comments_news_key_created_idx
  on public.apxf1_comments (news_key, created_at desc);

create index if not exists apxf1_comments_user_idx
  on public.apxf1_comments (user_id);

alter table public.apxf1_comments enable row level security;

drop policy if exists "apxf1_comments_select_all" on public.apxf1_comments;
create policy "apxf1_comments_select_all"
  on public.apxf1_comments for select
  to anon, authenticated
  using (true);

drop policy if exists "apxf1_comments_insert_own" on public.apxf1_comments;
create policy "apxf1_comments_insert_own"
  on public.apxf1_comments for insert
  to authenticated
  with check (auth.uid() = user_id and public.apxf1_can_write());

drop policy if exists "apxf1_comments_update_own" on public.apxf1_comments;
create policy "apxf1_comments_update_own"
  on public.apxf1_comments for update
  to authenticated
  using (auth.uid() = user_id or public.apxf1_is_admin())
  with check (auth.uid() = user_id or public.apxf1_is_admin());

drop policy if exists "apxf1_comments_delete_own_or_admin" on public.apxf1_comments;
create policy "apxf1_comments_delete_own_or_admin"
  on public.apxf1_comments for delete
  to authenticated
  using (auth.uid() = user_id or public.apxf1_is_admin());

create or replace view public.apxf1_news_comment_counts
with (security_invoker = true) as
  select news_key, count(*)::int as comments_count
  from public.apxf1_comments
  group by news_key;
