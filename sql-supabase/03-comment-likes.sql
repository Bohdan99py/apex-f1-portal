-- Лайки коментарів. Один користувач — один лайк на коментар.

create table if not exists public.apxf1_comment_likes (
  comment_id uuid not null references public.apxf1_comments (id) on delete cascade,
  user_id uuid not null references public.apxf1_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id)
);

create index if not exists apxf1_comment_likes_comment_idx
  on public.apxf1_comment_likes (comment_id);

alter table public.apxf1_comment_likes enable row level security;

drop policy if exists "apxf1_comment_likes_select_all" on public.apxf1_comment_likes;
create policy "apxf1_comment_likes_select_all"
  on public.apxf1_comment_likes for select
  to anon, authenticated
  using (true);

drop policy if exists "apxf1_comment_likes_insert_own" on public.apxf1_comment_likes;
create policy "apxf1_comment_likes_insert_own"
  on public.apxf1_comment_likes for insert
  to authenticated
  with check (auth.uid() = user_id and public.apxf1_can_write());

drop policy if exists "apxf1_comment_likes_delete_own" on public.apxf1_comment_likes;
create policy "apxf1_comment_likes_delete_own"
  on public.apxf1_comment_likes for delete
  to authenticated
  using (auth.uid() = user_id or public.apxf1_is_admin());
