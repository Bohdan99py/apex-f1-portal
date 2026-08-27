-- ============================================================
-- 021-base-blog.sql
-- Base module: blog namespace (universal blog/news)
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== BLOG (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-blg-001', 'base', 'en', 'blog', 'title', 'Blog'),
  ('base-en-blg-002', 'base', 'en', 'blog', 'latest_posts', 'Latest posts'),
  ('base-en-blg-003', 'base', 'en', 'blog', 'read_time', '{n} min read'),
  ('base-en-blg-004', 'base', 'en', 'blog', 'author', 'By {name}'),
  ('base-en-blg-005', 'base', 'en', 'blog', 'published_on', 'Published on {date}'),
  ('base-en-blg-006', 'base', 'en', 'blog', 'updated_on', 'Updated {date}'),
  ('base-en-blg-007', 'base', 'en', 'blog', 'tags', 'Tags'),
  ('base-en-blg-008', 'base', 'en', 'blog', 'categories', 'Categories'),
  ('base-en-blg-009', 'base', 'en', 'blog', 'comments', '{n} comments'),
  ('base-en-blg-010', 'base', 'en', 'blog', 'share', 'Share this post'),
  ('base-en-blg-011', 'base', 'en', 'blog', 'related_posts', 'Related articles'),
  ('base-en-blg-012', 'base', 'en', 'blog', 'archive', 'Archive'),
  ('base-en-blg-013', 'base', 'en', 'blog', 'search_posts', 'Search articles'),
  ('base-en-blg-014', 'base', 'en', 'blog', 'no_posts', 'No articles found'),
  ('base-en-blg-015', 'base', 'en', 'blog', 'back_to_blog', 'Back to blog');

-- ==================== BLOG (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-blg-001', 'base', 'ru', 'blog', 'title', 'Блог'),
  ('base-ru-blg-002', 'base', 'ru', 'blog', 'latest_posts', 'Последние статьи'),
  ('base-ru-blg-003', 'base', 'ru', 'blog', 'read_time', '{n} мин чтения'),
  ('base-ru-blg-004', 'base', 'ru', 'blog', 'author', 'Автор: {name}'),
  ('base-ru-blg-005', 'base', 'ru', 'blog', 'published_on', 'Опубликовано {date}'),
  ('base-ru-blg-006', 'base', 'ru', 'blog', 'updated_on', 'Обновлено {date}'),
  ('base-ru-blg-007', 'base', 'ru', 'blog', 'tags', 'Теги'),
  ('base-ru-blg-008', 'base', 'ru', 'blog', 'categories', 'Категории'),
  ('base-ru-blg-009', 'base', 'ru', 'blog', 'comments', '{n} комментариев'),
  ('base-ru-blg-010', 'base', 'ru', 'blog', 'share', 'Поделиться'),
  ('base-ru-blg-011', 'base', 'ru', 'blog', 'related_posts', 'Похожие статьи'),
  ('base-ru-blg-012', 'base', 'ru', 'blog', 'archive', 'Архив'),
  ('base-ru-blg-013', 'base', 'ru', 'blog', 'search_posts', 'Поиск по статьям'),
  ('base-ru-blg-014', 'base', 'ru', 'blog', 'no_posts', 'Статьи не найдены'),
  ('base-ru-blg-015', 'base', 'ru', 'blog', 'back_to_blog', 'Вернуться в блог');
