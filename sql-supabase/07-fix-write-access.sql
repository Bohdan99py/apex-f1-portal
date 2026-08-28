-- Лікування ситуації «увійшов, але нічого не можу написати».
--
-- Причина майже завжди одна: у auth.users акаунт є, а рядка в apxf1_profiles немає.
-- Тоді apxf1_can_write() повертає false, а вставка коментаря/повідомлення ще й
-- падає по зовнішньому ключу user_id -> apxf1_profiles(id). Так буває, якщо акаунт
-- зареєстрували ДО того, як виконали 01-profiles.sql (тригер тоді ще не існував),
-- або якщо тригер колись впав.
--
-- Файл ідемпотентний: можна виконувати скільки завгодно разів.
-- Виконувати ПІСЛЯ 01-05 і після того, як акаунт зареєстровано на сайті.

-- 1. Дописати профілі всім, у кого їх немає.
--    username має бути унікальним, тому до бази імені додається хвіст з uuid,
--    якщо таке ім'я вже зайняте або збігається всередині цієї ж вставки.
with missing as (
  select
    u.id,
    coalesce(
      nullif(
        lower(regexp_replace(
          coalesce(nullif(u.raw_user_meta_data ->> 'username', ''), split_part(u.email, '@', 1)),
          '[^a-zA-Z0-9_]', '', 'g'
        )),
        ''
      ),
      'racer'
    ) as base_name,
    nullif(u.raw_user_meta_data ->> 'display_name', '') as display_name
  from auth.users u
  where not exists (select 1 from public.apxf1_profiles p where p.id = u.id)
),
named as (
  select
    m.id,
    case
      when exists (select 1 from public.apxf1_profiles p where p.username = m.base_name)
        or count(*) over (partition by m.base_name) > 1
      then m.base_name || substr(replace(m.id::text, '-', ''), 1, 6)
      else m.base_name
    end as username,
    m.display_name,
    m.base_name
  from missing m
)
insert into public.apxf1_profiles (id, username, display_name, role)
select n.id, n.username, coalesce(n.display_name, n.base_name), 'user'
from named n
on conflict (id) do nothing;

-- 2. Підняти до 'user' усіх, кому роль випадково лишилась 'guest'
--    (guest = тільки читання; звичайний уболівальник має бути 'user').
update public.apxf1_profiles
set role = 'user'
where role = 'guest';

-- 3. Перестворити тригер автостворення профілю — на випадок, якщо він зник.
drop trigger if exists apxf1_on_auth_user_created on auth.users;
create trigger apxf1_on_auth_user_created
  after insert on auth.users
  for each row execute function public.apxf1_handle_new_user();

-- 4. Призначити модератора. Пошта — власника проєкту; змінити за потреби.
update public.apxf1_profiles p
set role = 'admin'
from auth.users u
where u.id = p.id
  and u.email = 'bogdanleontovic@gmail.com';

-- 5. Перевірка: у кожного акаунта має бути профіль і роль user/admin.
select u.email, p.username, p.role
from auth.users u
left join public.apxf1_profiles p on p.id = u.id
order by p.role desc, u.created_at desc;
