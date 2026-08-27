-- ============================================================
-- 110-niche-restaurant.sql
-- Niche: Restaurant / fine dining — specific translations
-- Target: modules/niche-restaurant.db
-- Language: EN only
-- ============================================================

CREATE TABLE IF NOT EXISTS translations (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, language TEXT NOT NULL,
  namespace TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL,
  context TEXT DEFAULT NULL, max_length INTEGER DEFAULT NULL,
  UNIQUE(module, language, namespace, key)
);
CREATE TABLE IF NOT EXISTS media_metadata (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, language TEXT NOT NULL,
  media_type TEXT NOT NULL, media_key TEXT NOT NULL,
  src TEXT DEFAULT '', alt TEXT DEFAULT '', title TEXT DEFAULT '',
  caption TEXT DEFAULT '', description TEXT DEFAULT '',
  width INTEGER DEFAULT NULL, height INTEGER DEFAULT NULL,
  mime_type TEXT DEFAULT '', extra_json TEXT DEFAULT '{}',
  UNIQUE(module, language, media_key)
);
CREATE TABLE IF NOT EXISTS seo_metadata (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, language TEXT NOT NULL,
  page_key TEXT NOT NULL, title TEXT DEFAULT '', description TEXT DEFAULT '',
  og_title TEXT DEFAULT '', og_description TEXT DEFAULT '', og_image TEXT DEFAULT '',
  canonical_path TEXT DEFAULT '', structured_data_json TEXT DEFAULT '{}',
  UNIQUE(module, language, page_key)
);
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, slug TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en', name TEXT NOT NULL DEFAULT '',
  description TEXT DEFAULT '', category TEXT DEFAULT '',
  price REAL DEFAULT 0, currency TEXT DEFAULT 'USD',
  sort_order INTEGER DEFAULT 0, active INTEGER NOT NULL DEFAULT 1,
  extra_json TEXT DEFAULT '{}', UNIQUE(module, slug, language)
);
CREATE INDEX IF NOT EXISTS idx_tr_lookup ON translations(module, language, namespace);
CREATE INDEX IF NOT EXISTS idx_tr_key ON translations(key);
CREATE INDEX IF NOT EXISTS idx_media_lookup ON media_metadata(module, language, media_type);
CREATE INDEX IF NOT EXISTS idx_seo_lookup ON seo_metadata(module, language);
CREATE INDEX IF NOT EXISTS idx_products_lookup ON products(module, language, category);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  -- Menu & dining
  ('rst-en-001', 'restaurant', 'en', 'restaurant', 'menu.title', 'Our Menu'),
  ('rst-en-002', 'restaurant', 'en', 'restaurant', 'menu.badge', 'Menu'),
  ('rst-en-003', 'restaurant', 'en', 'restaurant', 'menu.starters', 'Starters'),
  ('rst-en-004', 'restaurant', 'en', 'restaurant', 'menu.mains', 'Main Courses'),
  ('rst-en-005', 'restaurant', 'en', 'restaurant', 'menu.desserts', 'Desserts'),
  ('rst-en-006', 'restaurant', 'en', 'restaurant', 'menu.drinks', 'Drinks'),
  ('rst-en-007', 'restaurant', 'en', 'restaurant', 'menu.wine_list', 'Wine List'),
  ('rst-en-008', 'restaurant', 'en', 'restaurant', 'menu.specials', 'Chef''s Specials'),
  ('rst-en-009', 'restaurant', 'en', 'restaurant', 'menu.seasonal', 'Seasonal Menu'),
  ('rst-en-010', 'restaurant', 'en', 'restaurant', 'menu.tasting_menu', 'Tasting Menu'),
  ('rst-en-011', 'restaurant', 'en', 'restaurant', 'menu.prix_fixe', 'Prix Fixe'),
  ('rst-en-012', 'restaurant', 'en', 'restaurant', 'menu.daily_special', 'Today''s Special'),
  ('rst-en-013', 'restaurant', 'en', 'restaurant', 'menu.allergens', 'Allergen Information'),
  ('rst-en-014', 'restaurant', 'en', 'restaurant', 'menu.vegan', 'Vegan'),
  ('rst-en-015', 'restaurant', 'en', 'restaurant', 'menu.vegetarian', 'Vegetarian'),
  ('rst-en-016', 'restaurant', 'en', 'restaurant', 'menu.gluten_free', 'Gluten Free'),
  ('rst-en-017', 'restaurant', 'en', 'restaurant', 'menu.spicy', 'Spicy'),
  ('rst-en-018', 'restaurant', 'en', 'restaurant', 'menu.new_dish', 'New'),
  ('rst-en-019', 'restaurant', 'en', 'restaurant', 'menu.popular', 'Popular'),
  -- Reservations
  ('rst-en-020', 'restaurant', 'en', 'restaurant', 'reservation.title', 'Reserve a Table'),
  ('rst-en-021', 'restaurant', 'en', 'restaurant', 'reservation.subtitle', 'Book your dining experience'),
  ('rst-en-022', 'restaurant', 'en', 'restaurant', 'reservation.date', 'Date'),
  ('rst-en-023', 'restaurant', 'en', 'restaurant', 'reservation.time', 'Time'),
  ('rst-en-024', 'restaurant', 'en', 'restaurant', 'reservation.guests', 'Number of Guests'),
  ('rst-en-025', 'restaurant', 'en', 'restaurant', 'reservation.occasion', 'Special Occasion'),
  ('rst-en-026', 'restaurant', 'en', 'restaurant', 'reservation.notes', 'Special Requests'),
  ('rst-en-027', 'restaurant', 'en', 'restaurant', 'reservation.confirm', 'Confirm Reservation'),
  ('rst-en-028', 'restaurant', 'en', 'restaurant', 'reservation.confirmed', 'Reservation Confirmed!'),
  ('rst-en-029', 'restaurant', 'en', 'restaurant', 'reservation.cancelled', 'Reservation Cancelled'),
  ('rst-en-030', 'restaurant', 'en', 'restaurant', 'reservation.modify', 'Modify Reservation'),
  ('rst-en-031', 'restaurant', 'en', 'restaurant', 'reservation.no_availability', 'No availability for the selected time. Please try another.'),
  -- Dining info
  ('rst-en-032', 'restaurant', 'en', 'restaurant', 'info.dress_code', 'Dress Code'),
  ('rst-en-033', 'restaurant', 'en', 'restaurant', 'info.dress_code.smart_casual', 'Smart Casual'),
  ('rst-en-034', 'restaurant', 'en', 'restaurant', 'info.dress_code.formal', 'Formal'),
  ('rst-en-035', 'restaurant', 'en', 'restaurant', 'info.parking', 'Parking Available'),
  ('rst-en-036', 'restaurant', 'en', 'restaurant', 'info.private_dining', 'Private Dining'),
  ('rst-en-037', 'restaurant', 'en', 'restaurant', 'info.outdoor_seating', 'Outdoor Seating'),
  ('rst-en-038', 'restaurant', 'en', 'restaurant', 'info.live_music', 'Live Music'),
  ('rst-en-039', 'restaurant', 'en', 'restaurant', 'info.accepts_groups', 'Group Dining'),
  ('rst-en-040', 'restaurant', 'en', 'restaurant', 'info.corkage_fee', 'Corkage Fee'),
  -- Chef & story
  ('rst-en-041', 'restaurant', 'en', 'restaurant', 'chef.title', 'Meet the Chef'),
  ('rst-en-042', 'restaurant', 'en', 'restaurant', 'chef.philosophy', 'Culinary Philosophy'),
  ('rst-en-043', 'restaurant', 'en', 'restaurant', 'chef.signature_dish', 'Signature Dish'),
  -- Events & private
  ('rst-en-044', 'restaurant', 'en', 'restaurant', 'events.private_events', 'Private Events'),
  ('rst-en-045', 'restaurant', 'en', 'restaurant', 'events.corporate', 'Corporate Events'),
  ('rst-en-046', 'restaurant', 'en', 'restaurant', 'events.wedding', 'Wedding Reception'),
  ('rst-en-047', 'restaurant', 'en', 'restaurant', 'events.birthday', 'Birthday Celebration'),
  ('rst-en-048', 'restaurant', 'en', 'restaurant', 'events.inquire', 'Inquire About Events'),
  -- Awards & recognition
  ('rst-en-049', 'restaurant', 'en', 'restaurant', 'awards.michelin_star', 'Michelin Star'),
  ('rst-en-050', 'restaurant', 'en', 'restaurant', 'awards.recommended', 'Recommended'),
  -- Order & delivery
  ('rst-en-051', 'restaurant', 'en', 'restaurant', 'order.order_online', 'Order Online'),
  ('rst-en-052', 'restaurant', 'en', 'restaurant', 'order.pickup', 'Pickup'),
  ('rst-en-053', 'restaurant', 'en', 'restaurant', 'order.delivery', 'Delivery'),
  ('rst-en-054', 'restaurant', 'en', 'restaurant', 'order.estimated_time', 'Estimated time: {time}'),
  ('rst-en-055', 'restaurant', 'en', 'restaurant', 'order.minimum_order', 'Minimum order: {amount}'),
  ('rst-en-056', 'restaurant', 'en', 'restaurant', 'order.catering', 'Catering Orders'),
  -- Gift & loyalty
  ('rst-en-057', 'restaurant', 'en', 'restaurant', 'gift.gift_card', 'Gift Card'),
  ('rst-en-058', 'restaurant', 'en', 'restaurant', 'gift.buy_gift_card', 'Buy a Gift Card'),
  ('rst-en-059', 'restaurant', 'en', 'restaurant', 'loyalty.join', 'Join Our Loyalty Program'),
  ('rst-en-060', 'restaurant', 'en', 'restaurant', 'loyalty.points', '{points} Points');
