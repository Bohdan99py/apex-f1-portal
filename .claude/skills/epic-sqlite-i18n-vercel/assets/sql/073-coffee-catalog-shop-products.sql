-- ============================================================
-- 073-coffee-catalog-shop-products.sql
-- Coffee shop: online shop products → products table
-- Source: catalog/shop/products.ts
-- Target: modules/niche-coffee-shop.db → products table
-- Note: Source file contains 4 sample products + placeholder for ~100 more
-- ============================================================

INSERT OR REPLACE INTO products (id, module, slug, language, name, description, category, price, currency, sort_order) VALUES
  ('cof-en-sprd-001', 'coffee-shop', 'tres-banderas', 'en', 'Tres Banderas', 'Signature blend: chocolate, caramel, citrus', 'coffee-beans', 24.00, 'USD', 1),
  ('cof-en-sprd-002', 'coffee-shop', 'staycation-decaf', 'en', 'Staycation Decaf', 'Decaf with a clean profile and sweetness', 'coffee-beans', 27.00, 'USD', 2),
  ('cof-en-sprd-003', 'coffee-shop', 'villaure-guatemala', 'en', 'Villaure — Guatemala', 'Single origin: red berries, floral', 'coffee-beans', 31.00, 'USD', 3),
  ('cof-en-sprd-004', 'coffee-shop', 'la-loma-costa-rica', 'en', 'La Loma — Costa Rica', 'Clean profile, caramel, stone fruit', 'coffee-beans', 26.00, 'USD', 4);
