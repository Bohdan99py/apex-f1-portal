import path from "node:path";

export const DATA_DIR = path.join(process.cwd(), "src", "data");
export const MODULES_DIR = path.join(DATA_DIR, "modules");
export const SETTINGS_DB = path.join(DATA_DIR, "settings.db");

export const IS_PROD = process.env.NODE_ENV === "production";

export const DEFAULTS = {
  fallback_language: "en",
  default_language: "en",
  default_currency: "USD",
  currency_symbol: "$",
  currency_position: "before" as "before" | "after",
  tone_register: "neutral" as "neutral" | "formal" | "informal",
};

export interface Language {
  code: string;
  name: string;
  name_en: string;
  active: number;
  sort_order: number;
}

export interface ModuleRow {
  id: string;
  name: string;
  db_filename: string;
  enabled: number;
  sort_order: number;
  description: string;
}

export interface Translation {
  id: string;
  module: string;
  language: string;
  namespace: string;
  key: string;
  value: string;
  context: string | null;
  max_length: number | null;
}

export interface MediaMetadata {
  id: string;
  module: string;
  language: string;
  media_type: "image" | "video" | "audio" | "map" | string;
  media_key: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  description: string;
  width: number | null;
  height: number | null;
  mime_type: string;
  extra_json: string;
}

export interface SeoMetadata {
  id: string;
  module: string;
  language: string;
  page_key: string;
  title: string;
  description: string;
  og_title: string;
  og_description: string;
  og_image: string;
  canonical_path: string;
  structured_data_json: string;
}

export interface Product {
  id: string;
  module: string;
  slug: string;
  language: string;
  name: string;
  description: string;
  category: string;
  price: number;
  currency: string;
  sort_order: number;
  active: number;
  extra_json: string;
}

export type FlatTranslations = Record<string, string>;
