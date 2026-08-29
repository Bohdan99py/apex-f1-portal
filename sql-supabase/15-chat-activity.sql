-- Активність по кімнатах чату: скільки повідомлень усього, скільки за добу,
-- коли й від кого було останнє.
--
-- Навіщо вʼюха, а не запити з клієнта: supabase-js не вміє group by, тож без неї
-- список тем робив би по три count-запити НА КОЖНУ тему. Тут одна відповідь на
-- увесь список.
--
-- security_invoker = true — вʼюха читається правами того, хто питає, тобто діють
-- ті самі RLS-політики apxf1_chat_messages і apxf1_profiles (select дозволено всім).
-- Без цього вʼюха працювала б від власника й обходила RLS.
--
-- "Сьогодні" — доба за UTC (часовий пояс бази). Точності «календарний день
-- глядача» тут не треба: це підпис про жвавість кімнати, а не звіт.

create or replace view public.apxf1_chat_activity
with (security_invoker = true) as
  select
    m.room,
    count(*)::int as messages,
    count(*) filter (
      where m.created_at >= date_trunc('day', now())
    )::int as messages_today,
    count(distinct m.user_id)::int as people,
    max(m.created_at) as last_at,
    (
      select coalesce(p.display_name, p.username)
      from public.apxf1_chat_messages recent
      join public.apxf1_profiles p on p.id = recent.user_id
      where recent.room = m.room
      order by recent.created_at desc
      limit 1
    ) as last_author
  from public.apxf1_chat_messages m
  group by m.room;
