-- ЦЕЙ ФАЙЛ — ОСТАННІЙ. Порядок обов'язковий:
--   1) виконати 01-profiles.sql (створює таблицю apxf1_profiles),
--      далі 02, 03, 04, 05;
--   2) зареєструватися на сайті (/register) — тригер створить профіль;
--   3) тільки після цього виконати цей файл.
-- Помилка «relation "public.apxf1_profiles" does not exist» означає, що крок 1 ще не зроблено.
--
-- Призначення модератора. Виконувати вручну в SQL Editor після реєстрації акаунта.
-- Замінити пошту на потрібну. Один раз для себе — далі ролі роздає адмін прямо на сайті (/admin).

update public.apxf1_profiles p
set role = 'admin'
from auth.users u
where u.id = p.id
  and u.email = 'bogdanleontovic@gmail.com';

-- Перевірка:
-- select p.username, p.role, u.email
-- from public.apxf1_profiles p join auth.users u on u.id = p.id
-- order by p.created_at desc;

-- Зняти модератора:
-- update public.apxf1_profiles set role = 'user' where username = 'ім_я';

-- Заблокувати запис користувачу (лишити тільки читання, як у гостя):
-- update public.apxf1_profiles set role = 'guest' where username = 'ім_я';
