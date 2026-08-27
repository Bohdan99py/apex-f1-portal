"use client";

import { useEffect } from "react";

interface SetLocaleAttributesProps {
  locale: string;
  direction: "ltr" | "rtl";
}

export function SetLocaleAttributes({
  locale,
  direction,
}: SetLocaleAttributesProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
  }, [locale, direction]);

  return null;
}
