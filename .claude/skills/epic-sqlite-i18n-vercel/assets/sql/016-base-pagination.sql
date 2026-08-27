-- ============================================================
-- 016-base-pagination.sql
-- Base module: pagination namespace
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== PAGINATION (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-pag-001', 'base', 'en', 'pagination', 'next', 'Next'),
  ('base-en-pag-002', 'base', 'en', 'pagination', 'prev', 'Previous'),
  ('base-en-pag-003', 'base', 'en', 'pagination', 'first', 'First'),
  ('base-en-pag-004', 'base', 'en', 'pagination', 'last', 'Last'),
  ('base-en-pag-005', 'base', 'en', 'pagination', 'page_of', 'Page {current} of {total}'),
  ('base-en-pag-006', 'base', 'en', 'pagination', 'showing', 'Showing {from}–{to} of {total} results'),
  ('base-en-pag-007', 'base', 'en', 'pagination', 'per_page', 'Per page'),
  ('base-en-pag-008', 'base', 'en', 'pagination', 'no_results', 'No results found'),
  ('base-en-pag-009', 'base', 'en', 'pagination', 'no_results_hint', 'Try adjusting your search or filters'),
  ('base-en-pag-010', 'base', 'en', 'pagination', 'clear_filters', 'Clear filters'),
  ('base-en-pag-011', 'base', 'en', 'pagination', 'sort_by', 'Sort by'),
  ('base-en-pag-012', 'base', 'en', 'pagination', 'sort.newest', 'Newest first'),
  ('base-en-pag-013', 'base', 'en', 'pagination', 'sort.oldest', 'Oldest first'),
  ('base-en-pag-014', 'base', 'en', 'pagination', 'sort.price_asc', 'Price: low to high'),
  ('base-en-pag-015', 'base', 'en', 'pagination', 'sort.price_desc', 'Price: high to low'),
  ('base-en-pag-016', 'base', 'en', 'pagination', 'sort.popular', 'Most popular'),
  ('base-en-pag-017', 'base', 'en', 'pagination', 'sort.rating', 'Best rated');

-- ==================== PAGINATION (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-pag-001', 'base', 'ru', 'pagination', 'next', 'Следующая'),
  ('base-ru-pag-002', 'base', 'ru', 'pagination', 'prev', 'Предыдущая'),
  ('base-ru-pag-003', 'base', 'ru', 'pagination', 'first', 'Первая'),
  ('base-ru-pag-004', 'base', 'ru', 'pagination', 'last', 'Последняя'),
  ('base-ru-pag-005', 'base', 'ru', 'pagination', 'page_of', 'Страница {current} из {total}'),
  ('base-ru-pag-006', 'base', 'ru', 'pagination', 'showing', 'Показано {from}–{to} из {total} результатов'),
  ('base-ru-pag-007', 'base', 'ru', 'pagination', 'per_page', 'На странице'),
  ('base-ru-pag-008', 'base', 'ru', 'pagination', 'no_results', 'Ничего не найдено'),
  ('base-ru-pag-009', 'base', 'ru', 'pagination', 'no_results_hint', 'Попробуйте изменить запрос или фильтры'),
  ('base-ru-pag-010', 'base', 'ru', 'pagination', 'clear_filters', 'Сбросить фильтры'),
  ('base-ru-pag-011', 'base', 'ru', 'pagination', 'sort_by', 'Сортировка'),
  ('base-ru-pag-012', 'base', 'ru', 'pagination', 'sort.newest', 'Сначала новые'),
  ('base-ru-pag-013', 'base', 'ru', 'pagination', 'sort.oldest', 'Сначала старые'),
  ('base-ru-pag-014', 'base', 'ru', 'pagination', 'sort.price_asc', 'Цена: по возрастанию'),
  ('base-ru-pag-015', 'base', 'ru', 'pagination', 'sort.price_desc', 'Цена: по убыванию'),
  ('base-ru-pag-016', 'base', 'ru', 'pagination', 'sort.popular', 'Популярные'),
  ('base-ru-pag-017', 'base', 'ru', 'pagination', 'sort.rating', 'По рейтингу');
