import type { ReactNode } from "react";
import { LabLauncher } from "@/components/lab/LabLauncher";
import { BackToTop } from "@/components/site/BackToTop";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { LangProvider } from "@/contexts/lang-context";
import { SeasonProvider } from "@/lib/f1/season-client";
import { LANGS, normalizeLang } from "@/lib/i18n-site/dict";
import { LabProvider } from "@/lib/lab/client";
import { readLabConfig } from "@/lib/lab/store";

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
  const labConfig = readLabConfig();

  return (
    <LangProvider lang={lang}>
      <LabProvider initialConfig={labConfig}>
        <SeasonProvider>
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter lang={lang} />
          <LabLauncher />
          <BackToTop />
        </SeasonProvider>
      </LabProvider>
    </LangProvider>
  );
}
