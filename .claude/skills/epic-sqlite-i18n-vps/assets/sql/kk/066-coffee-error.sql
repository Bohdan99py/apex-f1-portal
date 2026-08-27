-- kk/066-coffee-error.sql — Kazakh seed for error namespace

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-kk-err-001', 'coffee-shop', 'kk', 'error', 'page404.title', 'Бет табылмады'),
  ('cof-kk-err-002', 'coffee-shop', 'kk', 'error', 'page404.desc', 'Сіз бос қаптан кофе қайнатуға тырысып жатқан секілдісіз. Бұл бет жоқ.'),
  ('cof-kk-err-003', 'coffee-shop', 'kk', 'error', 'page404.back_home', 'Басты бетке оралу'),
  ('cof-kk-err-010', 'coffee-shop', 'kk', 'error', 'maintenance.title', 'Техникалық жұмыстар'),
  ('cof-kk-err-011', 'coffee-shop', 'kk', 'error', 'maintenance.desc', 'Қазір біз кофе диірменін тазалап жатырмыз және жақын арада ораламыз!');
