import type { Metadata } from "next";
import { StandingsBoard } from "@/components/f1/StandingsBoard";
import {
  ROUNDS_DONE,
  ROUNDS_TOTAL,
  SEASON,
  STANDINGS_UPDATED,
} from "@/lib/f1/data";
import { formatDate } from "@/lib/f1/format";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: `Formula 1 ${SEASON} standings | Apex`,
  description:
    "Drivers and constructors standings of the 2026 Formula 1 season after the Dutch Grand Prix.",
};

export default async function StandingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-[calc(var(--header-h)+3rem)] sm:px-6">
      <header className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "standings.kicker", {
            season: SEASON,
            done: ROUNDS_DONE,
            total: ROUNDS_TOTAL,
          })}
        </p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">
          {t(lang, "standings.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "standings.lead", {
            date: formatDate(STANDINGS_UPDATED, lang),
          })}
        </p>
      </header>

      <StandingsBoard />
    </div>
  );
}
