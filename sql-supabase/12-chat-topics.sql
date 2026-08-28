-- Теми чату. Раніше чат був один (room = 'paddock'), тепер кімнат багато:
-- apxf1_chat_messages.room = apxf1_chat_topics.slug.
-- Тему може створити будь-який користувач із правом запису; закріплює лише адмін.
-- Файл ідемпотентний.

create table if not exists public.apxf1_chat_topics (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9-]{2,40}$'),
  title text not null check (char_length(btrim(title)) between 2 and 60),
  description text check (char_length(description) <= 200),
  emoji text not null default '💬',
  pinned boolean not null default false,
  created_by uuid references public.apxf1_profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists apxf1_chat_topics_pinned_idx
  on public.apxf1_chat_topics (pinned desc, created_at);

alter table public.apxf1_chat_topics enable row level security;

drop policy if exists "apxf1_chat_topics_select_all" on public.apxf1_chat_topics;
create policy "apxf1_chat_topics_select_all"
  on public.apxf1_chat_topics for select
  to anon, authenticated
  using (true);

drop policy if exists "apxf1_chat_topics_insert_own" on public.apxf1_chat_topics;
create policy "apxf1_chat_topics_insert_own"
  on public.apxf1_chat_topics for insert
  to authenticated
  with check (
    auth.uid() = created_by
    and public.apxf1_can_write()
    and pinned = false
  );

-- Редагувати тему може автор (крім прапорця pinned) або адмін.
drop policy if exists "apxf1_chat_topics_update_own" on public.apxf1_chat_topics;
create policy "apxf1_chat_topics_update_own"
  on public.apxf1_chat_topics for update
  to authenticated
  using (auth.uid() = created_by)
  with check (auth.uid() = created_by and pinned = false);

drop policy if exists "apxf1_chat_topics_update_admin" on public.apxf1_chat_topics;
create policy "apxf1_chat_topics_update_admin"
  on public.apxf1_chat_topics for update
  to authenticated
  using (public.apxf1_is_admin())
  with check (public.apxf1_is_admin());

drop policy if exists "apxf1_chat_topics_delete_own_or_admin" on public.apxf1_chat_topics;
create policy "apxf1_chat_topics_delete_own_or_admin"
  on public.apxf1_chat_topics for delete
  to authenticated
  using (auth.uid() = created_by or public.apxf1_is_admin());

-- Базові теми сайту. created_by = null означає «системна тема».
insert into public.apxf1_chat_topics (slug, title, description, emoji, pinned)
values
  ('paddock', 'Падок', 'Загальний чат: усе про поточний вікенд і сезон.', '🏁', true),
  ('favourite-driver', 'Улюблений пілот', 'За кого вболіваєш і чому саме за нього.', '🧑‍🚀', true),
  ('predictions', 'Прогнози на етап', 'Хто виграє наступну гонку і хто зійде на першому колі.', '🔮', true),
  ('tech-2026', 'Техніка 2026', 'Нові силові установки, активна аеродинаміка, стале пальне.', '⚙️', true),
  ('classics', 'Класика Ф1', 'Легендарні гонки, старі боліди й пілоти минулого.', '📼', true)
on conflict (slug) do nothing;

-- Realtime, щоб нова тема з'являлась у всіх без перезавантаження.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'apxf1_chat_topics'
  ) then
    alter publication supabase_realtime add table public.apxf1_chat_topics;
  end if;
end
$$;

select slug, title, pinned from public.apxf1_chat_topics order by pinned desc, created_at;
