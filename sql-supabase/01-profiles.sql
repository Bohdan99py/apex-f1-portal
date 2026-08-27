-- Проєкт: Апекс (F1). Префікс усіх таблиць — apxf1_ (одна БД на 10-20+ тестових проєктів).
-- Ролі: guest (anon, лише читання) / user (свої записи) / admin (модерація).
-- Service Role не використовується: сайт ходить у БД тільки з anon-ключем + RLS.

create table if not exists public.apxf1_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  favorite_team text,
  bio text,
  role text not null default 'user' check (role in ('guest', 'user', 'admin')),
  created_at timestamptz not null default now()
);

create index if not exists apxf1_profiles_role_idx on public.apxf1_profiles (role);

alter table public.apxf1_profiles enable row level security;

-- Хелпери. security definer + фіксований search_path, щоб політики не рекурсували по RLS.
create or replace function public.apxf1_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.apxf1_profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

create or replace function public.apxf1_my_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select p.role from public.apxf1_profiles p where p.id = auth.uid()),
    'guest'
  );
$$;

create or replace function public.apxf1_can_write()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.apxf1_profiles p
    where p.id = auth.uid() and p.role in ('user', 'admin')
  );
$$;

-- guest (anon) і всі інші: читати профілі можна.
drop policy if exists "apxf1_profiles_select_all" on public.apxf1_profiles;
create policy "apxf1_profiles_select_all"
  on public.apxf1_profiles for select
  to anon, authenticated
  using (true);

drop policy if exists "apxf1_profiles_insert_own" on public.apxf1_profiles;
create policy "apxf1_profiles_insert_own"
  on public.apxf1_profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- Свій профіль редагує власник, але роль собі підняти не може: role лишається старою.
drop policy if exists "apxf1_profiles_update_own" on public.apxf1_profiles;
create policy "apxf1_profiles_update_own"
  on public.apxf1_profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = public.apxf1_my_role()
  );

-- Ролі роздає лише адмін.
drop policy if exists "apxf1_profiles_update_admin" on public.apxf1_profiles;
create policy "apxf1_profiles_update_admin"
  on public.apxf1_profiles for update
  to authenticated
  using (public.apxf1_is_admin())
  with check (public.apxf1_is_admin());

-- Профіль створюється автоматично при реєстрації (email + пароль).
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
  base_name := coalesce(
    nullif(new.raw_user_meta_data ->> 'username', ''),
    split_part(new.email, '@', 1)
  );
  base_name := lower(regexp_replace(base_name, '[^a-zA-Z0-9_]', '', 'g'));
  if base_name = '' then
    base_name := 'racer';
  end if;

  final_name := base_name;
  while exists (select 1 from public.apxf1_profiles p where p.username = final_name) loop
    suffix := suffix + 1;
    final_name := base_name || suffix::text;
  end loop;

  insert into public.apxf1_profiles (id, username, display_name, favorite_team, role)
  values (
    new.id,
    final_name,
    coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), final_name),
    nullif(new.raw_user_meta_data ->> 'favorite_team', ''),
    'user'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists apxf1_on_auth_user_created on auth.users;
create trigger apxf1_on_auth_user_created
  after insert on auth.users
  for each row execute function public.apxf1_handle_new_user();
