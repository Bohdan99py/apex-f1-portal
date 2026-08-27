-- ============================================================
-- 055-coffee-menu.sql
-- Coffee shop: menu namespace
-- Source: r006-menu.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-mnu-001', 'coffee-shop', 'en', 'menu', 'badge', 'Our Menu'),
  ('cof-en-mnu-002', 'coffee-shop', 'en', 'menu', 'title.v1', 'Food and Drinks at the Cafe'),
  ('cof-en-mnu-003', 'coffee-shop', 'en', 'menu', 'title.v2', 'Our Selection'),
  ('cof-en-mnu-004', 'coffee-shop', 'en', 'menu', 'subtitle.v1', 'Every drink is prepared with love and attention to detail'),
  ('cof-en-mnu-005', 'coffee-shop', 'en', 'menu', 'subtitle.v2', 'From breakfasts and sandwiches to signature drinks and desserts'),
  ('cof-en-mnu-006', 'coffee-shop', 'en', 'menu', 'subtitle.v3', 'From classic to exclusive signature blends – find your perfect taste'),
  ('cof-en-mnu-007', 'coffee-shop', 'en', 'menu', 'service_hours', 'Full menu available: 7:30 AM — 2:40 PM'),
  ('cof-en-mnu-008', 'coffee-shop', 'en', 'menu', 'cta.v1', 'Did not find what you were looking for? We have many more delicious drinks!'),
  ('cof-en-mnu-009', 'coffee-shop', 'en', 'menu', 'cta_button.v1', 'Full Menu'),
  ('cof-en-mnu-010', 'coffee-shop', 'en', 'menu', 'cta_button.v2', 'Order');
