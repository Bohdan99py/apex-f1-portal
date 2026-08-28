import type { Metadata } from "next";
import { WikiBoard } from "@/components/f1/WikiBoard";
import { GLOSSARY } from "@/lib/f1/glossary";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Formula 1 glossary | Apex",
  description:
    "DRS, undercut, parc ferme, safety car and the rest of the Formula 1 vocabulary, explained in plain words.",
};

export default async function WikiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-[calc(var(--header-h)+3rem)] sm:px-6">
      <header className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "wiki.kicker", { count: GLOSSARY.length })}
        </p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">
          {t(lang, "wiki.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "wiki.lead")}
        </p>
      </header>

      <WikiBoard />
    </div>
  );
}
