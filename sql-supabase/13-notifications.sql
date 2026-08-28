-- Сповіщення. Рядки створюють тригери (security definer), а не клієнт:
-- інакше довелось би дозволити будь-кому писати іншим у стрічку.
--
-- Текст у базі не зберігається — лише kind + subject + link. Речення збирає
-- фронтенд зі словника, тому сповіщення однакові й українською, і англійською.
-- Файл ідемпотентний.

create table if not exists public.apxf1_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.apxf1_profiles (id) on delete cascade,
  actor_id uuid references public.apxf1_profiles (id) on delete set null,
  kind text not null check (
    kind in ('comment_like', 'comment_reply', 'topic_message', 'topic_new', 'system')
  ),
  subject text,
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists apxf1_notifications_user_idx
  on public.apxf1_notifications (user_id, created_at desc);

create index if not exists apxf1_notifications_unread_idx
  on public.apxf1_notifications (user_id)
  where read_at is null;

alter table public.apxf1_notifications enable row level security;

drop policy if exists "apxf1_notifications_select_own" on public.apxf1_notifications;
create policy "apxf1_notifications_select_own"
  on public.apxf1_notifications for select
  to authenticated
  using (auth.uid() = user_id);

-- Позначити прочитаним може лише власник.
drop policy if exists "apxf1_notifications_update_own" on public.apxf1_notifications;
create policy "apxf1_notifications_update_own"
  on public.apxf1_notifications for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "apxf1_notifications_delete_own" on public.apxf1_notifications;
create policy "apxf1_notifications_delete_own"
  on public.apxf1_notifications for delete
  to authenticated
  using (auth.uid() = user_id);

-- Вручну писати в чужу стрічку може лише адмін (kind = 'system', оголошення).
drop policy if exists "apxf1_notifications_insert_admin" on public.apxf1_notifications;
create policy "apxf1_notifications_insert_admin"
  on public.apxf1_notifications for insert
  to authenticated
  with check (public.apxf1_is_admin());

-- 1. Лайк коментаря -> автору коментаря.
create or replace function public.apxf1_notify_comment_like()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_owner uuid;
  v_title text;
begin
  select c.user_id, c.news_title
    into v_owner, v_title
  from public.apxf1_comments c
  where c.id = new.comment_id;

  if v_owner is null or v_owner = new.user_id then
    return new;
  end if;

  insert into public.apxf1_notifications (user_id, actor_id, kind, subject, link)
  values (v_owner, new.user_id, 'comment_like', v_title, '/news');

  return new;
exception
  when others then
    return new;
end;
$$;

drop trigger if exists apxf1_on_comment_like on public.apxf1_comment_likes;
create trigger apxf1_on_comment_like
  after insert on public.apxf1_comment_likes
  for each row execute function public.apxf1_notify_comment_like();

-- 2. Новий коментар -> усім, хто вже писав під цією новиною.
create or replace function public.apxf1_notify_comment_reply()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.apxf1_notifications (user_id, actor_id, kind, subject, link)
  select distinct c.user_id, new.user_id, 'comment_reply', new.news_title, '/news'
  from public.apxf1_comments c
  where c.news_key = new.news_key
    and c.user_id <> new.user_id;

  return new;
exception
  when others then
    return new;
end;
$$;

drop trigger if exists apxf1_on_comment_reply on public.apxf1_comments;
create trigger apxf1_on_comment_reply
  after insert on public.apxf1_comments
  for each row execute function public.apxf1_notify_comment_reply();

-- 3. Повідомлення в темі -> автору теми.
create or replace function public.apxf1_notify_topic_message()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_owner uuid;
  v_title text;
begin
  select t.created_by, t.title into v_owner, v_title
  from public.apxf1_chat_topics t
  where t.slug = new.room;

  if v_owner is null or v_owner = new.user_id then
    return new;
  end if;

  insert into public.apxf1_notifications (user_id, actor_id, kind, subject, link)
  values (v_owner, new.user_id, 'topic_message', v_title, '/community');

  return new;
exception
  when others then
    return new;
end;
$$;

drop trigger if exists apxf1_on_topic_message on public.apxf1_chat_messages;
create trigger apxf1_on_topic_message
  after insert on public.apxf1_chat_messages
  for each row execute function public.apxf1_notify_topic_message();

-- 4. Нова тема -> усім іншим уболівальникам.
create or replace function public.apxf1_notify_new_topic()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.created_by is null then
    return new;
  end if;

  insert into public.apxf1_notifications (user_id, actor_id, kind, subject, link)
  select p.id, new.created_by, 'topic_new', new.title, '/community'
  from public.apxf1_profiles p
  where p.id <> new.created_by;

  return new;
exception
  when others then
    return new;
end;
$$;

drop trigger if exists apxf1_on_new_topic on public.apxf1_chat_topics;
create trigger apxf1_on_new_topic
  after insert on public.apxf1_chat_topics
  for each row execute function public.apxf1_notify_new_topic();

-- Realtime, щоб дзвіночок оновлювався без перезавантаження.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'apxf1_notifications'
  ) then
    alter publication supabase_realtime add table public.apxf1_notifications;
  end if;
end
$$;

select kind, count(*)::int as rows
from public.apxf1_notifications
group by kind
order by rows desc;
