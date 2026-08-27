-- ============================================================
-- 075-coffee-seo-metadata.sql
-- Coffee shop: SEO metadata (EN + RU only — other languages via Gemini)
-- Source: metadataCafe.ts, metadataPortfolio.ts
-- Target: modules/niche-coffee-shop.db → seo_metadata table
-- ============================================================

-- ==================== CAFE SITE ====================
INSERT OR REPLACE INTO seo_metadata (id, module, language, page_key, title, description) VALUES
  ('cof-seo-cafe-en-001', 'coffee-shop', 'en', 'cafe.home',
    'Premium Coffee Shop | Artisan Coffee & Cozy Atmosphere',
    'Experience the finest specialty coffee in a warm, welcoming environment. Fresh roasted beans, expertly crafted beverages, and a space to relax and connect. Visit us today.'),
  ('cof-seo-cafe-ru-001', 'coffee-shop', 'ru', 'cafe.home',
    'Премиальная кофейня | Авторский кофе и уютная атмосфера',
    'Откройте для себя лучший specialty кофе в теплой, гостеприимной обстановке. Свежеобжаренные зерна, мастерски приготовленные напитки и пространство для отдыха и общения. Посетите нас сегодня.');

-- ==================== PORTFOLIO SITE ====================
INSERT OR REPLACE INTO seo_metadata (id, module, language, page_key, title, description) VALUES
  ('cof-seo-prt-en-001', 'coffee-shop', 'en', 'portfolio.home',
    'EpicMindArt | Web Developer & Designer for Coffee Shops',
    'I create stunning, fast, and conversion-focused landing pages and websites for coffee shops, roasters, and cafes worldwide. Let''s bring your brand to life online.'),
  ('cof-seo-prt-ru-001', 'coffee-shop', 'ru', 'portfolio.home',
    'EpicMindArt | Веб-разработчик и дизайнер для кофеен',
    'Я создаю потрясающие, быстрые и конверсионные лендинги и вебсайты для кофеен, обжарщиков и кафе по всему миру. Давайте оживим ваш бренд онлайн.');
