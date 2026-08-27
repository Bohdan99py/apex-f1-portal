-- ============================================================
-- 070b-coffee-incafe-products-classics-and-bakery.sql
-- Project-specific cafe-3 menu items.
-- These augment 070-coffee-catalog-incafe-products.sql
-- (which has barista-favorites + signature + seasonal + ...).
-- Source: cafe-0000003 menu of EpicMindArt-Portfolio-Site-Coffee.
-- Target: modules/niche-coffee-shop.db → products + media_metadata tables.
--
-- Note: some slugs (espresso, matcha-latte, flat-white, etc.) intentionally
-- live alongside the base entries with overlapping categories. Consumer filters
-- by the explicit cafe-3 slug list in page.tsx, so this is non-conflicting.
-- ============================================================

-- ============================================================
-- PRODUCTS (EN)
-- ============================================================
INSERT OR REPLACE INTO products (id, module, slug, language, name, description, category, price, currency, sort_order, extra_json) VALUES
  -- Classics
  ('cof-en-prd-100', 'coffee-shop', 'latte', 'en', 'Latte', 'Espresso with steamed milk and a thin layer of foam', 'classics', 4.50, 'USD', 100, '{"stock": 50}'),
  ('cof-en-prd-101', 'coffee-shop', 'cappuccino', 'en', 'Cappuccino', 'Espresso topped with equal parts steamed milk and foam', 'classics', 4.00, 'USD', 101, '{"stock": 50}'),
  ('cof-en-prd-102', 'coffee-shop', 'americano', 'en', 'Americano', 'Espresso diluted with hot water for a clean, smooth flavor', 'classics', 3.50, 'USD', 102, '{"stock": 50}'),
  ('cof-en-prd-103', 'coffee-shop', 'mocha', 'en', 'Mocha', 'Espresso, steamed milk and rich chocolate', 'classics', 5.00, 'USD', 103, '{"stock": 50}'),

  -- Seasonal specials
  ('cof-en-prd-110', 'coffee-shop', 'pumpkin-spice-latte', 'en', 'Pumpkin Spice Latte', 'Espresso with pumpkin spice, steamed milk and whipped cream', 'seasonal', 5.50, 'USD', 110, '{"stock": 30}'),
  ('cof-en-prd-111', 'coffee-shop', 'matcha-latte', 'en', 'Matcha Latte', 'Premium Japanese matcha whisked with steamed milk', 'seasonal', 5.25, 'USD', 111, '{"stock": 30}'),
  ('cof-en-prd-112', 'coffee-shop', 'flat-white', 'en', 'Flat White', 'Two ristretto shots with velvety microfoam', 'seasonal', 4.75, 'USD', 112, '{"stock": 30}'),
  ('cof-en-prd-113', 'coffee-shop', 'raf-coffee', 'en', 'Raf Coffee', 'Espresso, cream and vanilla sugar — silky and aromatic', 'seasonal', 5.00, 'USD', 113, '{"stock": 30}'),

  -- Bakery & sweet
  ('cof-en-prd-120', 'coffee-shop', 'danish-chocolate-croissant', 'en', 'Chocolate Croissant', 'Buttery flaky croissant filled with dark chocolate', 'bakery-sweet', 3.50, 'USD', 120, '{"stock": 24}'),
  ('cof-en-prd-121', 'coffee-shop', 'bakery-walnut-cinnamon-roll', 'en', 'Walnut Cinnamon Roll', 'Soft cinnamon roll with toasted walnuts and cream cheese glaze', 'bakery-sweet', 4.00, 'USD', 121, '{"stock": 18}'),
  ('cof-en-prd-122', 'coffee-shop', 'muffin', 'en', 'Blueberry Muffin', 'Fresh-baked muffin packed with blueberries', 'bakery-sweet', 3.25, 'USD', 122, '{"stock": 24}'),
  ('cof-en-prd-123', 'coffee-shop', 'ind-chocolate-chip-cookie', 'en', 'Chocolate Chip Cookie', 'Crisp on the outside, chewy on the inside, with dark chocolate chunks', 'bakery-sweet', 2.75, 'USD', 123, '{"stock": 36}'),

  -- Espresso-based
  ('cof-en-prd-130', 'coffee-shop', 'espresso', 'en', 'Espresso', 'A single shot of our signature blend, rich and full-bodied', 'espresso', 2.50, 'USD', 130, '{"stock": 100}'),
  ('cof-en-prd-131', 'coffee-shop', 'caramel-macchiato', 'en', 'Caramel Macchiato', 'Vanilla-flavored milk topped with espresso and caramel drizzle', 'espresso', 5.25, 'USD', 131, '{"stock": 40}'),
  ('cof-en-prd-132', 'coffee-shop', 'cortado', 'en', 'Cortado', 'Equal parts espresso and warm milk, bold yet smooth', 'espresso', 4.00, 'USD', 132, '{"stock": 30}'),
  ('cof-en-prd-133', 'coffee-shop', 'cold-brew', 'en', 'Cold Brew', 'Slow-steeped 18-hour cold brew, served over ice', 'espresso', 4.75, 'USD', 133, '{"stock": 40}');

-- ============================================================
-- MEDIA_METADATA (EN) — thumbnails
-- ============================================================
INSERT OR REPLACE INTO media_metadata (id, module, language, media_type, media_key, src, alt, width, height, mime_type) VALUES
  ('cof-en-med-100', 'coffee-shop', 'en', 'image', 'product.latte.thumbnail', '/images/menu/coffee/latte/classic-white-glasses/1x1/1024x1024/angle-45_00001.webp', 'Latte in a clear glass on white background', 1024, 1024, 'image/webp'),
  ('cof-en-med-101', 'coffee-shop', 'en', 'image', 'product.cappuccino.thumbnail', '/images/menu/coffee/cappuccino/classic/1x1/1024x1024/angle-45_00001.webp', 'Classic cappuccino with heart latte art', 1024, 1024, 'image/webp'),
  ('cof-en-med-102', 'coffee-shop', 'en', 'image', 'product.americano.thumbnail', '/images/menu/coffee/espresso/americano/classic/1x1/1024x1024/angle-45_00001.webp', 'Americano in white ceramic cup', 1024, 1024, 'image/webp'),
  ('cof-en-med-103', 'coffee-shop', 'en', 'image', 'product.mocha.thumbnail', '/images/menu/coffee/mocha-mocaccino/classic/1x1/1024x1024/angle-45_00001.webp', 'Mocha topped with chocolate shavings', 1024, 1024, 'image/webp'),
  ('cof-en-med-110', 'coffee-shop', 'en', 'image', 'product.pumpkin-spice-latte.thumbnail', '/images/menu/coffee/latte/pumpkin-classic/1x1/1024x1024/angle-45_00001.webp', 'Pumpkin spice latte topped with cinnamon dust', 1024, 1024, 'image/webp'),
  ('cof-en-med-111', 'coffee-shop', 'en', 'image', 'product.matcha-latte.thumbnail', '/images/menu/coffee/matcha/classic/1x1/1024x1024/angle-45_00001.webp', 'Bright green matcha latte with milk foam', 1024, 1024, 'image/webp'),
  ('cof-en-med-112', 'coffee-shop', 'en', 'image', 'product.flat-white.thumbnail', '/images/menu/coffee/flat-white/classic/1x1/1024x1024/angle-45_00001.webp', 'Flat white with silky microfoam and tulip latte art', 1024, 1024, 'image/webp'),
  ('cof-en-med-113', 'coffee-shop', 'en', 'image', 'product.raf-coffee.thumbnail', '/images/menu/coffee/raf/classic/1x1/1024x1024/angle-45_00001.webp', 'Raf coffee in a tall glass with creamy texture', 1024, 1024, 'image/webp'),
  ('cof-en-med-120', 'coffee-shop', 'en', 'image', 'product.danish-chocolate-croissant.thumbnail', '/images/menu/food/croissant-chocolate-almonds/classic/1x1/1024x1024/angle-45_00001.webp', 'Chocolate croissant with almond flakes', 1024, 1024, 'image/webp'),
  ('cof-en-med-121', 'coffee-shop', 'en', 'image', 'product.bakery-walnut-cinnamon-roll.thumbnail', '/images/menu/food/cinnabon-walnuts/classic/1x1/1024x1024/angle-45_00001.webp', 'Walnut cinnamon roll with glaze', 1024, 1024, 'image/webp'),
  ('cof-en-med-122', 'coffee-shop', 'en', 'image', 'product.muffin.thumbnail', '/images/menu/food/muffin/classic/1x1/1024x1024/angle-45_00001.webp', 'Blueberry muffin with golden crust', 1024, 1024, 'image/webp'),
  ('cof-en-med-123', 'coffee-shop', 'en', 'image', 'product.ind-chocolate-chip-cookie.thumbnail', '/images/menu/food/cookie-chocolate/classic/1x1/1024x1024/angle-45_00001.webp', 'Chocolate chip cookie with dark chunks', 1024, 1024, 'image/webp'),
  ('cof-en-med-130', 'coffee-shop', 'en', 'image', 'product.espresso.thumbnail', '/images/menu/coffee/espresso/classic/1x1/1024x1024/angle-45_00001.webp', 'Single espresso shot in white porcelain cup', 1024, 1024, 'image/webp'),
  ('cof-en-med-131', 'coffee-shop', 'en', 'image', 'product.caramel-macchiato.thumbnail', '/images/menu/coffee/caramel-macchiato/classic/1x1/1024x1024/angle-45_00001.webp', 'Layered caramel macchiato with caramel drizzle', 1024, 1024, 'image/webp'),
  ('cof-en-med-132', 'coffee-shop', 'en', 'image', 'product.cortado.thumbnail', '/images/menu/coffee/espresso/classic/1x1/1024x1024/angle-45_00001.webp', 'Cortado in small clear glass with milk', 1024, 1024, 'image/webp'),
  ('cof-en-med-133', 'coffee-shop', 'en', 'image', 'product.cold-brew.thumbnail', '/images/menu/coffee/cold-brew/classic/1x1/1024x1024/angle-45_00001.webp', 'Cold brew over ice in a tall glass', 1024, 1024, 'image/webp');
