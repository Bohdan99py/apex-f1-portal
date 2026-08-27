"use client";

import {
  createContext,
  createElement,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
} from "react";
import type { FlatTranslations } from "./config";

interface I18nContextValue {
  lang: string;
  translations: FlatTranslations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  lang,
  translations,
  children,
}: {
  lang: string;
  translations: FlatTranslations;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ lang, translations }), [lang, translations]);
  return createElement(I18nContext.Provider, { value }, children);
}

function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error(
      "useI18n / useT / useLocale must be used inside <I18nProvider>",
    );
  }
  return ctx;
}

export function useLocale(): string {
  return useI18n().lang;
}

export function useT(): (fullKey: string) => string {
  const { translations } = useI18n();
  return useCallback(
    (fullKey: string) => {
      const value = translations[fullKey];
      return value ?? fullKey;
    },
    [translations],
  );
}

export function useScopedT(namespace: string): (key: string) => string {
  const t = useT();
  return useCallback((key: string) => t(`${namespace}.${key}`), [t, namespace]);
}
