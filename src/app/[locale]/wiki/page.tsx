import { ArrowRight, GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { WikiBoard } from "@/components/f1/WikiBoard";
import { GLOSSARY } from "@/lib/f1/glossary";
import { normalizeLang, t } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";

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
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "wiki.kicker", { count: GLOSSARY.length })}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "wiki.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "wiki.lead")}
        </p>

        <Link
          href={localePath(lang, "/start")}
          className="group mt-5 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[var(--f1-red)]/50"
        >
          <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[var(--f1-red)]" />
          <span className="min-w-0 flex-1 text-sm leading-relaxed text-white/55">
            {t(lang, "start.wikiHint")}
          </span>
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-white/30 transition-transform group-hover:translate-x-1" />
        </Link>
      </header>

      <WikiBoard />
    </div>
  );
}
