import type { Metadata } from "next";
import { BeginnerGuide } from "@/components/f1/BeginnerGuide";
import { GUIDE_CHAPTERS } from "@/lib/f1/beginner";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Formula 1 for beginners | Apex",
  description:
    "A plain-language Formula 1 course for newcomers: how a race weekend works, where points come from, why the cars are so fast, tyres, flags and penalties.",
};

export default async function StartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-9">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "start.kicker")}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "start.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/45">
          {t(lang, "start.lead", { count: GUIDE_CHAPTERS.length })}
        </p>
      </header>

      <BeginnerGuide />
    </div>
  );
}
