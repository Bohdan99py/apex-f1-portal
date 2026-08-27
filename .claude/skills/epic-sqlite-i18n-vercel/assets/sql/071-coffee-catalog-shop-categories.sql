-- ============================================================
-- 071-coffee-catalog-shop-categories.sql
-- Coffee shop: online shop categories (translations table)
-- Source: catalog/shop/categories.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-shc-001', 'coffee-shop', 'en', 'catalog', 'shop.category.coffee_beans', 'Coffee Beans'),
  ('cof-en-shc-002', 'coffee-shop', 'en', 'catalog', 'shop.category.subscriptions', 'Subscriptions'),
  ('cof-en-shc-003', 'coffee-shop', 'en', 'catalog', 'shop.category.instant_coffee', 'Instant Coffee'),
  ('cof-en-shc-004', 'coffee-shop', 'en', 'catalog', 'shop.category.merch', 'Merch'),
  ('cof-en-shc-005', 'coffee-shop', 'en', 'catalog', 'shop.category.brewing_equipment', 'Equipment'),
  ('cof-en-shc-006', 'coffee-shop', 'en', 'catalog', 'shop.category.gift_cards', 'Gift Cards'),
  ('cof-en-shc-007', 'coffee-shop', 'en', 'catalog', 'shop.category.capsules', 'Capsules');
