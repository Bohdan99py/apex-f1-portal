import type { Metadata } from "next";
import { HistoryBoard } from "@/components/f1/HistoryBoard";
import { SEASON } from "@/lib/f1/data";
import { CHAMPIONS } from "@/lib/f1/history";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Formula 1 history | Apex",
  description:
    "Every Formula 1 world champion since 1950, the eras that changed the sport and the races people still talk about.",
};

export default async function HistoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);
  const first = CHAMPIONS[0].year;
  const last = CHAMPIONS[CHAMPIONS.length - 1].year;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "history.kicker", { from: first, to: last })}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "history.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "history.lead", { season: SEASON })}
        </p>
      </header>

      <HistoryBoard />
    </div>
  );
}
