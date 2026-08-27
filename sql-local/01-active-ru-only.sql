-- Active languages for this template: only Russian by default.
-- To enable more languages: UPDATE languages SET active=1 WHERE code IN ('en','uk',...);
-- Then sync src/middleware.ts `locales` array.
UPDATE languages SET active=0;
UPDATE languages SET active=1 WHERE code='ru';
