import "server-only";
import { getEnabledModules, loadFlat } from "./cache";
import {
  DEFAULTS,
  type FlatTranslations,
  type Language,
  type MediaMetadata,
  type Product,
  type SeoMetadata,
} from "./config";
import { openModule, openSettings } from "./db";

export function getSettings(): Record<string, string> {
  const db = openSettings();
  const rows = db.prepare("SELECT name, value FROM general").all() as {
    name: string;
    value: string;
  }[];
  const out: Record<string, string> = {};
  for (const row of rows) out[row.name] = row.value;
  return out;
}

export function getSetting(name: string, fallback = ""): string {
  const db = openSettings();
  const row = db
    .prepare("SELECT value FROM general WHERE name = ?")
    .get(name) as { value: string } | undefined;
  return row?.value ?? fallback;
}

export function getActiveLanguages(): Language[] {
  const db = openSettings();
  return db
    .prepare(
      "SELECT code, name, name_en, active, sort_order FROM languages WHERE active = 1 ORDER BY sort_order, code",
    )
    .all() as Language[];
}

export function getAllLanguages(): Language[] {
  const db = openSettings();
  return db
    .prepare(
      "SELECT code, name, name_en, active, sort_order FROM languages ORDER BY active DESC, sort_order, code",
    )
    .all() as Language[];
}

export function getTranslations(language: string): FlatTranslations {
  const fallback = getSetting("fallback_language", DEFAULTS.fallback_language);
  const langMap = loadFlat(language);
  if (language === fallback) return langMap;
  return { ...loadFlat(fallback), ...langMap };
}

function resolveRegister(
  map: FlatTranslations,
  fullKey: string,
  register: string,
): string | undefined {
  if (register && register !== "neutral") {
    const withRegister = map[`${fullKey}.${register}`];
    if (withRegister != null) return withRegister;
  }
  return map[fullKey];
}

export function t(language: string, namespace: string, key: string): string {
  const fullKey = `${namespace}.${key}`;
  const register = getSetting("tone_register", DEFAULTS.tone_register);
  const fallbackLang = getSetting(
    "fallback_language",
    DEFAULTS.fallback_language,
  );

  const direct = resolveRegister(loadFlat(language), fullKey, register);
  if (direct != null) return direct;

  if (language !== fallbackLang) {
    const fb = resolveRegister(loadFlat(fallbackLang), fullKey, register);
    if (fb != null) return fb;
  }

  return fullKey;
}

export function getProducts(
  language: string,
  options: {
    module?: string;
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  } = {},
): Product[] {
  const modules = getEnabledModules();
  const { module, category, search, page = 1, limit = 50 } = options;
  const target = module
    ? modules.find((m) => m.name === module)
    : (modules.find((m) => m.name.startsWith("niche-")) ?? modules[0]);
  if (!target) return [];

  const db = openModule(target.db_filename);
  const fallback = getSetting("fallback_language", DEFAULTS.fallback_language);

  const queryFor = (lang: string): Product[] => {
    const where: string[] = ["language = ?", "active = 1"];
    const params: unknown[] = [lang];
    if (category) {
      where.push("category = ?");
      params.push(category);
    }
    if (search) {
      where.push("(name LIKE ? OR description LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }
    const offset = Math.max(0, (page - 1) * limit);
    params.push(limit, offset);
    return db
      .prepare(
        `SELECT * FROM products WHERE ${where.join(" AND ")} ORDER BY sort_order, name LIMIT ? OFFSET ?`,
      )
      .all(...params) as Product[];
  };

  const rows = queryFor(language);
  if (rows.length > 0 || language === fallback) return rows;
  return queryFor(fallback);
}

export function getSeoMetadata(
  language: string,
  pageKey: string,
): SeoMetadata | null {
  const fallback = getSetting("fallback_language", DEFAULTS.fallback_language);
  const tryLang = (lang: string): SeoMetadata | null => {
    for (const mod of getEnabledModules()) {
      const db = openModule(mod.db_filename);
      const row = db
        .prepare(
          "SELECT * FROM seo_metadata WHERE language = ? AND page_key = ?",
        )
        .get(lang, pageKey) as SeoMetadata | undefined;
      if (row) return row;
    }
    return null;
  };
  return (
    tryLang(language) ?? (language === fallback ? null : tryLang(fallback))
  );
}

export function getMediaMetadata(
  language: string,
  mediaKey: string,
): MediaMetadata | null {
  const fallback = getSetting("fallback_language", DEFAULTS.fallback_language);
  const tryLang = (lang: string): MediaMetadata | null => {
    for (const mod of getEnabledModules()) {
      const db = openModule(mod.db_filename);
      const row = db
        .prepare(
          "SELECT * FROM media_metadata WHERE language = ? AND media_key = ?",
        )
        .get(lang, mediaKey) as MediaMetadata | undefined;
      if (row) return row;
    }
    return null;
  };
  return (
    tryLang(language) ?? (language === fallback ? null : tryLang(fallback))
  );
}
