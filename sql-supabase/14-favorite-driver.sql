-- Улюблений пілот у профілі. Окрема колонка, бо улюблена команда й улюблений
-- пілот — різні речі: можна вболівати за Ferrari, але за Ферстаппена.
--
-- Зберігаємо id пілота з src/lib/f1/data.ts (verstappen, leclerc, norris...),
-- не назву — так само, як 09-fix-comments-and-teams.sql зробив із favorite_team.
-- Без FK і без check: склад пілотів живе в коді й міняється щосезону, база про
-- нього знати не мусить. Невідомий id фронтенд просто не покаже.
--
-- Ідемпотентно: add column if not exists. Політики не чіпаємо — колонка
-- потрапляє під наявні apxf1_profiles_select_all / apxf1_profiles_update_own.

alter table public.apxf1_profiles
  add column if not exists favorite_driver text;

create index if not exists apxf1_profiles_favorite_driver_idx
  on public.apxf1_profiles (favorite_driver)
  where favorite_driver is not null;
