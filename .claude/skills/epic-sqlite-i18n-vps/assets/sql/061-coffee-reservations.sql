-- ============================================================
-- 061-coffee-reservations.sql
-- Coffee shop: reservations namespace
-- Source: r014-reservations.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-rsv-001', 'coffee-shop', 'en', 'reservations', 'title.v1', 'Book a Table'),
  ('cof-en-rsv-002', 'coffee-shop', 'en', 'reservations', 'subtitle.v1', 'Reserve your table online.'),
  ('cof-en-rsv-010', 'coffee-shop', 'en', 'reservations', 'form.date', 'Date'),
  ('cof-en-rsv-011', 'coffee-shop', 'en', 'reservations', 'form.time', 'Time'),
  ('cof-en-rsv-012', 'coffee-shop', 'en', 'reservations', 'form.party_size', 'Number of Guests'),
  ('cof-en-rsv-013', 'coffee-shop', 'en', 'reservations', 'form.notes', 'Special Requests'),
  ('cof-en-rsv-020', 'coffee-shop', 'en', 'reservations', 'confirmation.title.v1', 'Table booked!'),
  ('cof-en-rsv-021', 'coffee-shop', 'en', 'reservations', 'confirmation.message.v1', 'We look forward to seeing you! A confirmation has been sent to your email.');
