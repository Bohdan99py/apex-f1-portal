-- Дві проблеми, які вилізли на живому проєкті.
--
-- 1) Коментарі не завантажувались:
--    "Could not embed because more than one relationship was found
--     for 'apxf1_comments' and 'apxf1_profiles'".
--    PostgREST будує вкладений select за зовнішнім ключем. Якщо на
--    apxf1_comments висить БІЛЬШЕ НІЖ ОДИН FK на apxf1_profiles (так буває,
--    коли таблицю правили вручну або додавали ключ повторно), він не знає,
--    який із них брати, і відмовляється. Чат працював, бо там ключ один.
--
--    У коді запит уже уточнено підказкою (apxf1_profiles!user_id), тож
--    коментарі запрацюють і без цього файлу. Але зайвий ключ краще прибрати.
--
-- 2) Улюблена команда зберігалась назвою («Red Bull»), а решта сайту очікує
--    id («redbull») — через це «Пульс спільноти» нікого не рахував.
--    Код тепер пише id; цей файл переписує вже збережені назви.
--
-- Файл ідемпотентний.

-- 1. Прибрати зайві FK з apxf1_comments на apxf1_profiles, лишивши один.
do $$
declare
  keep_name text;
  extra record;
begin
  select con.conname into keep_name
  from pg_constraint con
  join pg_class child on child.oid = con.conrelid
  join pg_class parent on parent.oid = con.confrelid
  where con.contype = 'f'
    and child.relname = 'apxf1_comments'
    and parent.relname = 'apxf1_profiles'
  order by (con.conname = 'apxf1_comments_user_id_fkey') desc, con.conname
  limit 1;

  if keep_name is null then
    raise notice 'FK apxf1_comments -> apxf1_profiles не знайдено, нічого прибирати';
    return;
  end if;

  for extra in
    select con.conname
    from pg_constraint con
    join pg_class child on child.oid = con.conrelid
    join pg_class parent on parent.oid = con.confrelid
    where con.contype = 'f'
      and child.relname = 'apxf1_comments'
      and parent.relname = 'apxf1_profiles'
      and con.conname <> keep_name
  loop
    execute format(
      'alter table public.apxf1_comments drop constraint %I',
      extra.conname
    );
    raise notice 'Прибрано зайвий FK: %', extra.conname;
  end loop;
end
$$;

-- 2. Перевести favorite_team з назв команд на id.
update public.apxf1_profiles p
set favorite_team = m.id
from (values
  ('Mercedes', 'mercedes'),
  ('Ferrari', 'ferrari'),
  ('McLaren', 'mclaren'),
  ('Red Bull', 'redbull'),
  ('Racing Bulls', 'racingbulls'),
  ('Alpine', 'alpine'),
  ('Williams', 'williams'),
  ('Aston Martin', 'astonmartin'),
  ('Haas', 'haas'),
  ('Audi', 'audi'),
  ('Cadillac', 'cadillac')
) as m(name, id)
where p.favorite_team = m.name;

-- 3. Перевірка. Після виконання має лишитись рівно один FK,
--    а favorite_team — тільки id з переліку вище (або null).
select con.conname as comments_fk
from pg_constraint con
join pg_class child on child.oid = con.conrelid
join pg_class parent on parent.oid = con.confrelid
where con.contype = 'f'
  and child.relname = 'apxf1_comments'
  and parent.relname = 'apxf1_profiles';

select favorite_team, count(*)::int as profiles
from public.apxf1_profiles
group by favorite_team
order by profiles desc;
