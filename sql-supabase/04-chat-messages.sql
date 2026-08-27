-- Спільний чат уболівальників. Realtime вмикається наприкінці файлу.

create table if not exists public.apxf1_chat_messages (
  id uuid primary key default gen_random_uuid(),
  room text not null default 'paddock',
  user_id uuid not null references public.apxf1_profiles (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists apxf1_chat_room_created_idx
  on public.apxf1_chat_messages (room, created_at desc);

alter table public.apxf1_chat_messages enable row level security;

drop policy if exists "apxf1_chat_select_all" on public.apxf1_chat_messages;
create policy "apxf1_chat_select_all"
  on public.apxf1_chat_messages for select
  to anon, authenticated
  using (true);

drop policy if exists "apxf1_chat_insert_own" on public.apxf1_chat_messages;
create policy "apxf1_chat_insert_own"
  on public.apxf1_chat_messages for insert
  to authenticated
  with check (auth.uid() = user_id and public.apxf1_can_write());

drop policy if exists "apxf1_chat_delete_own_or_admin" on public.apxf1_chat_messages;
create policy "apxf1_chat_delete_own_or_admin"
  on public.apxf1_chat_messages for delete
  to authenticated
  using (auth.uid() = user_id or public.apxf1_is_admin());

alter publication supabase_realtime add table public.apxf1_chat_messages;
