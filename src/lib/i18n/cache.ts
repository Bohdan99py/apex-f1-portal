import type { FlatTranslations, ModuleRow } from "./config";
import { moduleExists, openModule, openSettings } from "./db";

let cachedModules: ModuleRow[] | null = null;
const translationCache = new Map<string, FlatTranslations>();

export function getEnabledModules(): ModuleRow[] {
  if (cachedModules) return cachedModules;
  const settings = openSettings();
  const rows = settings
    .prepare(
      "SELECT id, name, db_filename, enabled, sort_order, description FROM modules WHERE enabled = 1 ORDER BY sort_order, name",
    )
    .all() as ModuleRow[];
  cachedModules = rows.filter((row) => moduleExists(row.db_filename));
  return cachedModules;
}

function loadModuleTranslations(
  dbFilename: string,
  language: string,
): { key: string; value: string }[] {
  const db = openModule(dbFilename);
  return db
    .prepare(
      "SELECT namespace, key, value FROM translations WHERE language = ?",
    )
    .all(language)
    .map((row) => {
      const r = row as { namespace: string; key: string; value: string };
      return { key: `${r.namespace}.${r.key}`, value: r.value };
    });
}

export function loadFlat(language: string): FlatTranslations {
  const cached = translationCache.get(language);
  if (cached) return cached;
  const merged: FlatTranslations = {};
  const modules = getEnabledModules();
  for (const mod of modules) {
    for (const { key, value } of loadModuleTranslations(
      mod.db_filename,
      language,
    )) {
      merged[key] = value;
    }
  }
  translationCache.set(language, merged);
  return merged;
}

export function invalidate(language?: string): void {
  if (language) {
    translationCache.delete(language);
  } else {
    translationCache.clear();
    cachedModules = null;
  }
}
