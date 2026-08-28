-- Ручні правки результатів етапу.
--
-- Навіщо: адмін часто знає підсумок гонки раніше, ніж він з'явиться у відкритому
-- API (Jolpica наповнюють волонтери, буває затримка в кілька годин). Тоді адмін
-- вводить класифікацію руками, сайт одразу показує її, а коли API нарешті віддає
-- свої дані — показує РІЗНИЦЮ між ручним варіантом і джерелом, а не мовчки
-- перезаписує чиюсь роботу.
--
-- Пріоритет на сайті: ручна правка > API > знімок у репозиторії.
--
-- payload має вигляд:
--   {
--     "classification": [
--       { "driverId": "norris", "position": 1, "status": "finished", "grid": 2, "points": 25 },
--       ...
--     ],
--     "pole": "norris",
--     "fastestLap": "leclerc",
--     "laps": 57
--   }

create table if not exists public.apxf1_race_overrides (
  round int primary key check (round between 1 and 30),
  season int not null default 2026,
  payload jsonb not null,
  note text,
  updated_by uuid references public.apxf1_profiles (id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists apxf1_race_overrides_season_idx
  on public.apxf1_race_overrides (season);

alter table public.apxf1_race_overrides enable row level security;

-- Читають усі: правки мають бути видні кожному відвідувачу.
drop policy if exists "apxf1_overrides_select_all" on public.apxf1_race_overrides;
create policy "apxf1_overrides_select_all"
  on public.apxf1_race_overrides for select
  to anon, authenticated
  using (true);

-- Пише лише адмін.
drop policy if exists "apxf1_overrides_insert_admin" on public.apxf1_race_overrides;
create policy "apxf1_overrides_insert_admin"
  on public.apxf1_race_overrides for insert
  to authenticated
  with check (public.apxf1_is_admin() and auth.uid() = updated_by);

drop policy if exists "apxf1_overrides_update_admin" on public.apxf1_race_overrides;
create policy "apxf1_overrides_update_admin"
  on public.apxf1_race_overrides for update
  to authenticated
  using (public.apxf1_is_admin())
  with check (public.apxf1_is_admin());

drop policy if exists "apxf1_overrides_delete_admin" on public.apxf1_race_overrides;
create policy "apxf1_overrides_delete_admin"
  on public.apxf1_race_overrides for delete
  to authenticated
  using (public.apxf1_is_admin());

-- Перевірка: які етапи зараз перекриті вручну.
select round, note, updated_at
from public.apxf1_race_overrides
order by round;
