-- ============================================================
-- 068-coffee-catalog-incafe-categories.sql
-- Coffee shop: catalog in-cafe categories (translations table)
-- Source: catalog/inCafe/categories.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-cat-001', 'coffee-shop', 'en', 'catalog', 'incafe.category.hot', 'Hot'),
  ('cof-en-cat-002', 'coffee-shop', 'en', 'catalog', 'incafe.category.cold', 'Cold'),
  ('cof-en-cat-003', 'coffee-shop', 'en', 'catalog', 'incafe.category.special', 'Special'),
  ('cof-en-cat-004', 'coffee-shop', 'en', 'catalog', 'incafe.category.signature.v1', 'Signature'),
  ('cof-en-cat-005', 'coffee-shop', 'en', 'catalog', 'incafe.category.signature.v2', 'Signature Drinks'),
  ('cof-en-cat-006', 'coffee-shop', 'en', 'catalog', 'incafe.category.single_origin', 'Single Origin'),
  ('cof-en-cat-007', 'coffee-shop', 'en', 'catalog', 'incafe.category.by_roast', 'By Roast'),
  ('cof-en-cat-008', 'coffee-shop', 'en', 'catalog', 'incafe.category.featured', 'Featured'),
  ('cof-en-cat-009', 'coffee-shop', 'en', 'catalog', 'incafe.category.barista_favorites', 'Barista''s Favorites'),
  ('cof-en-cat-010', 'coffee-shop', 'en', 'catalog', 'incafe.category.seasonal', 'Seasonal Specialties'),
  ('cof-en-cat-011', 'coffee-shop', 'en', 'catalog', 'incafe.category.specialties', 'Specialty Drinks'),
  ('cof-en-cat-012', 'coffee-shop', 'en', 'catalog', 'incafe.category.classics.v1', 'Coffee Classics'),
  ('cof-en-cat-013', 'coffee-shop', 'en', 'catalog', 'incafe.category.classics.v2', 'Classic Coffee'),
  ('cof-en-cat-014', 'coffee-shop', 'en', 'catalog', 'incafe.category.espresso.v1', 'Espresso'),
  ('cof-en-cat-015', 'coffee-shop', 'en', 'catalog', 'incafe.category.espresso.v2', 'Espresso Drinks'),
  ('cof-en-cat-016', 'coffee-shop', 'en', 'catalog', 'incafe.category.blended', 'Blended'),
  ('cof-en-cat-017', 'coffee-shop', 'en', 'catalog', 'incafe.category.fresh_teas', 'Freshly Brewed Tea'),
  ('cof-en-cat-018', 'coffee-shop', 'en', 'catalog', 'incafe.category.milk_teas', 'Milk Teas'),
  ('cof-en-cat-019', 'coffee-shop', 'en', 'catalog', 'incafe.category.bottled', 'Bottled Drinks'),
  ('cof-en-cat-020', 'coffee-shop', 'en', 'catalog', 'incafe.category.sandwiches', 'Sandwiches'),
  ('cof-en-cat-021', 'coffee-shop', 'en', 'catalog', 'incafe.category.breakfast.v1', 'Breakfast'),
  ('cof-en-cat-022', 'coffee-shop', 'en', 'catalog', 'incafe.category.breakfast.v2', 'All-Day Breakfast'),
  ('cof-en-cat-023', 'coffee-shop', 'en', 'catalog', 'incafe.category.soups_salads', 'Soups & Salads'),
  ('cof-en-cat-024', 'coffee-shop', 'en', 'catalog', 'incafe.category.bakery_savory', 'Savory Bakery'),
  ('cof-en-cat-025', 'coffee-shop', 'en', 'catalog', 'incafe.category.bakery_sweet', 'Sweet Bakery'),
  ('cof-en-cat-026', 'coffee-shop', 'en', 'catalog', 'incafe.category.danishes', 'Danishes & Strudels'),
  ('cof-en-cat-027', 'coffee-shop', 'en', 'catalog', 'incafe.category.toasts', 'Toasts'),
  ('cof-en-cat-028', 'coffee-shop', 'en', 'catalog', 'incafe.category.cakes_full', 'Whole Cakes'),
  ('cof-en-cat-029', 'coffee-shop', 'en', 'catalog', 'incafe.category.cakes_slices', 'Dessert Slices'),
  ('cof-en-cat-030', 'coffee-shop', 'en', 'catalog', 'incafe.category.sea_salt', 'Sea Salt Series'),
  ('cof-en-cat-031', 'coffee-shop', 'en', 'catalog', 'incafe.category.add_ons', 'Add-Ons');

-- ==================== COLLECTIONS ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-col-001', 'coffee-shop', 'en', 'catalog', 'incafe.collection.featured.title', 'Featured'),
  ('cof-en-col-002', 'coffee-shop', 'en', 'catalog', 'incafe.collection.featured.subtitle', 'Our guests most loved items'),
  ('cof-en-col-003', 'coffee-shop', 'en', 'catalog', 'incafe.collection.barista_fav.title', 'Baristas Favorites'),
  ('cof-en-col-004', 'coffee-shop', 'en', 'catalog', 'incafe.collection.barista_fav.subtitle', 'Picks from our team'),
  ('cof-en-col-005', 'coffee-shop', 'en', 'catalog', 'incafe.collection.seasonal.title', 'Seasonal Specialties'),
  ('cof-en-col-006', 'coffee-shop', 'en', 'catalog', 'incafe.collection.seasonal.subtitle', 'Limited-time offers');
