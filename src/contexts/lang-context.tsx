"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";
import {
  DEFAULT_LANG,
  type DictKey,
  type Lang,
  t as translate,
} from "@/lib/i18n-site/dict";

type LangState = {
  lang: Lang;
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
};

const LangContext = createContext<LangState>({
  lang: DEFAULT_LANG,
  t: (key, vars) => translate(DEFAULT_LANG, key, vars),
});

export function LangProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  const value = useMemo<LangState>(
    () => ({ lang, t: (key, vars) => translate(lang, key, vars) }),
    [lang],
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangState {
  return useContext(LangContext);
}
