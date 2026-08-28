"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "./config";

let cached: SupabaseClient | null = null;

const REMEMBER_KEY = "apxf1_remember";

/**
 * «Запам'ятати мене».
 *
 * Увімкнено (типово): сесія лежить у localStorage і переживає закриття браузера.
 * Вимкнено: сесія в sessionStorage — зникає разом із вкладкою. Це важливо на
 * чужому чи спільному комп'ютері.
 *
 * Прапорець читається при КОЖНОМУ зверненні до сховища, тому перемикання
 * працює й для вже створеного клієнта.
 */
export function setRemember(value: boolean): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(REMEMBER_KEY, value ? "1" : "0");
  if (value) return;
  // Перенести те, що вже лежить у localStorage, у сесійне сховище —
  // інакше старий запис пережив би вимкнений прапорець.
  for (let index = window.localStorage.length - 1; index >= 0; index -= 1) {
    const key = window.localStorage.key(index);
    if (!key?.startsWith("sb-")) continue;
    const stored = window.localStorage.getItem(key);
    if (stored !== null) window.sessionStorage.setItem(key, stored);
    window.localStorage.removeItem(key);
  }
}

export function getRemember(): boolean {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(REMEMBER_KEY) !== "0";
}

function activeStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return getRemember() ? window.localStorage : window.sessionStorage;
}

const storage = {
  getItem(key: string): string | null {
    return activeStorage()?.getItem(key) ?? null;
  },
  setItem(key: string, value: string): void {
    activeStorage()?.setItem(key, value);
  },
  removeItem(key: string): void {
    // Прибираємо з обох сховищ: прапорець міг перемикнутись між входами.
    window?.localStorage?.removeItem(key);
    window?.sessionStorage?.removeItem(key);
  },
};

export function getBrowserSupabase(): SupabaseClient | null {
  if (cached) return cached;
  const env = getSupabaseEnv();
  if (!env) return null;
  cached = createBrowserClient(env.url, env.key, {
    auth: { storage, persistSession: true, autoRefreshToken: true },
  });
  return cached;
}
