import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { LangProvider } from "@/contexts/lang-context";
import { LANGS, normalizeLang } from "@/lib/i18n-site/dict";

export function generateStaticParams() {
  return LANGS.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  return (
    <LangProvider lang={lang}>
      <SiteHeader />
      <main className="min-h-screen">{children}</main>
      <SiteFooter lang={lang} />
    </LangProvider>
  );
}
