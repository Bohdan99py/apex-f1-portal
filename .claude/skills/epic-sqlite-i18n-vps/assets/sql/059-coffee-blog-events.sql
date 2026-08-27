-- ============================================================
-- 059-coffee-blog-events.sql
-- Coffee shop: blog and events namespaces
-- Source: r011-blog.ts, r012-events.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

-- ==================== BLOG ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-blg-001', 'coffee-shop', 'en', 'blog', 'page_title.v1', 'Blog'),
  ('cof-en-blg-002', 'coffee-shop', 'en', 'blog', 'page_subtitle.v1', 'Articles, recipes, stories, and news.'),
  ('cof-en-blg-003', 'coffee-shop', 'en', 'blog', 'featured_post.v1', 'Featured Post'),
  ('cof-en-blg-004', 'coffee-shop', 'en', 'blog', 'author_prefix.v1', 'By');

-- ==================== EVENTS ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-evt-001', 'coffee-shop', 'en', 'events', 'page_title.v1', 'Events'),
  ('cof-en-evt-002', 'coffee-shop', 'en', 'events', 'page_subtitle.v1', 'Workshops, cuppings, and special events.'),
  ('cof-en-evt-003', 'coffee-shop', 'en', 'events', 'upcoming_events.v1', 'Upcoming Events'),
  ('cof-en-evt-004', 'coffee-shop', 'en', 'events', 'past_events.v1', 'Past Events');
