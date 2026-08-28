-- Реєстрація падає, хоча підтвердження пошти вимкнене.
--
-- Найчастіша причина: тригер apxf1_on_auth_user_created виконується В ТІЙ САМІЙ
-- транзакції, що й створення користувача. Якщо вставка в apxf1_profiles з будь-якої
-- причини впаде (зайнятий username, змінена схема, зламаний тип), Supabase відкотить
-- УСЮ транзакцію і поверне «Database error saving new user» — акаунт не створиться
-- зовсім. Далі й вхід не працює: користувача просто немає.
--
-- Власник проєкту цього не бачить, бо його акаунт створений раніше й уже існує.
--
-- Рішення нижче: тригер більше НЕ може зламати реєстрацію. Якщо профіль не вдалося
-- створити, помилка проковтується (з notice у логи), акаунт створюється, а профіль
-- дозаписує сайт при першому вході — ensureProfile() у src/contexts/auth-context.tsx.
--
-- Файл ідемпотентний.

create or replace function public.apxf1_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base_name text;
  final_name text;
  suffix int := 0;
begin
  begin
    base_name := coalesce(
      nullif(new.raw_user_meta_data ->> 'username', ''),
      split_part(new.email, '@', 1)
    );
    base_name := lower(regexp_replace(base_name, '[^a-zA-Z0-9_]', '', 'g'));
    if base_name = '' or base_name is null then
      base_name := 'racer';
    end if;

    final_name := base_name;
    -- Обмежений цикл: раніше він теоретично міг крутитись нескінченно.
    while suffix < 50
      and exists (select 1 from public.apxf1_profiles p where p.username = final_name)
    loop
      suffix := suffix + 1;
      final_name := base_name || suffix::text;
    end loop;

    -- Якщо 50 спроб не вистачило — беремо хвіст від uuid, він унікальний.
    if exists (select 1 from public.apxf1_profiles p where p.username = final_name) then
      final_name := base_name || substr(replace(new.id::text, '-', ''), 1, 8);
    end if;

    insert into public.apxf1_profiles (id, username, display_name, favorite_team, role)
    values (
      new.id,
      final_name,
      coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), final_name),
      nullif(new.raw_user_meta_data ->> 'favorite_team', ''),
      'user'
    )
    on conflict (id) do nothing;
  exception
    when others then
      -- Головне: НЕ зривати реєстрацію. Профіль створить сайт при першому вході.
      raise warning 'apxf1_handle_new_user: профіль не створено (%): %', sqlstate, sqlerrm;
  end;

  return new;
end;
$$;

drop trigger if exists apxf1_on_auth_user_created on auth.users;
create trigger apxf1_on_auth_user_created
  after insert on auth.users
  for each row execute function public.apxf1_handle_new_user();

-- ДІАГНОСТИКА. Виконати після невдалої спроби реєстрації.

-- 1. Чи є акаунти без профілю (тобто тригер таки падав)?
select u.email, u.created_at, (p.id is null) as profile_missing
from auth.users u
left join public.apxf1_profiles p on p.id = u.id
order by u.created_at desc
limit 20;

-- 2. Чи не займає хтось той самий username?
select username, count(*)::int as duplicates
from public.apxf1_profiles
group by username
having count(*) > 1;

-- 3. Скільки взагалі акаунтів і профілів.
select
  (select count(*) from auth.users)::int as users,
  (select count(*) from public.apxf1_profiles)::int as profiles;
