-- ============================================================
-- 052-coffee-header.sql
-- Coffee shop: header namespace
-- Source: r004-header.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-hdr-001', 'coffee-shop', 'en', 'header', 'brand', 'Epic Cafe'),
  ('cof-en-hdr-002', 'coffee-shop', 'en', 'header', 'tagline', 'Craft Coffee Epic Cafe'),
  ('cof-en-hdr-003', 'coffee-shop', 'en', 'header', 'announcement.free_shipping', 'Free shipping on orders over $50'),
  ('cof-en-hdr-004', 'coffee-shop', 'en', 'header', 'nav.home', 'Home'),
  ('cof-en-hdr-005', 'coffee-shop', 'en', 'header', 'nav.menu', 'Menu'),
  ('cof-en-hdr-006', 'coffee-shop', 'en', 'header', 'nav.about', 'About Us'),
  ('cof-en-hdr-007', 'coffee-shop', 'en', 'header', 'nav.shop', 'Shop'),
  ('cof-en-hdr-008', 'coffee-shop', 'en', 'header', 'nav.services', 'Services'),
  ('cof-en-hdr-009', 'coffee-shop', 'en', 'header', 'nav.blog', 'Blog'),
  ('cof-en-hdr-010', 'coffee-shop', 'en', 'header', 'nav.events', 'Events'),
  ('cof-en-hdr-011', 'coffee-shop', 'en', 'header', 'nav.contact', 'Contact'),
  ('cof-en-hdr-012', 'coffee-shop', 'en', 'header', 'nav.faq', 'FAQ'),
  ('cof-en-hdr-013', 'coffee-shop', 'en', 'header', 'nav.works', 'Our Work'),
  ('cof-en-hdr-014', 'coffee-shop', 'en', 'header', 'nav.book_now', 'Book Now'),
  ('cof-en-hdr-015', 'coffee-shop', 'en', 'header', 'actions.book_table', 'Book a Table'),
  ('cof-en-hdr-016', 'coffee-shop', 'en', 'header', 'actions.account', 'My Account'),
  ('cof-en-hdr-017', 'coffee-shop', 'en', 'header', 'actions.login', 'Log In'),
  ('cof-en-hdr-018', 'coffee-shop', 'en', 'header', 'actions.register', 'Register'),
  ('cof-en-hdr-019', 'coffee-shop', 'en', 'header', 'actions.search', 'Search'),
  ('cof-en-hdr-020', 'coffee-shop', 'en', 'header', 'cart.title', 'Your Cart'),
  ('cof-en-hdr-021', 'coffee-shop', 'en', 'header', 'cart.item_count_label', 'items');
