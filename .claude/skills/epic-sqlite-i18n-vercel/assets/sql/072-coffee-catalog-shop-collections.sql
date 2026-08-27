-- ============================================================
-- 072-coffee-catalog-shop-collections.sql
-- Coffee shop: online shop collections (translations table)
-- Source: catalog/shop/collections.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-sco-001', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_coffee.title', 'Coffee'),
  ('cof-en-sco-002', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_coffee.subtitle', 'Best lots of the week'),
  ('cof-en-sco-003', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_subscriptions.title', 'Subscriptions'),
  ('cof-en-sco-004', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_subscriptions.subtitle', 'Get coffee delivered regularly'),
  ('cof-en-sco-005', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_instant.title', 'Instant Coffee'),
  ('cof-en-sco-006', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_instant.subtitle', 'Specialty on the go'),
  ('cof-en-sco-007', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_merch.title', 'Merch'),
  ('cof-en-sco-008', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_merch.subtitle', 'Accessories and goods'),
  ('cof-en-sco-009', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_equipment.title', 'Equipment'),
  ('cof-en-sco-010', 'coffee-shop', 'en', 'catalog', 'shop.collection.featured_equipment.subtitle', 'For the perfect brew');
