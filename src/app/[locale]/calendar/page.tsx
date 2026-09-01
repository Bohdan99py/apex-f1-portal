import type { Metadata } from "next";
import { CalendarBoard } from "@/components/f1/CalendarBoard";
import { CALENDAR, SEASON } from "@/lib/f1/data";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: `Formula 1 ${SEASON} calendar | Apex`,
  description:
    "Every Grand Prix of the 2026 season: dates, circuits, cities and sprint weekends with a countdown.",
};

export default async function CalendarPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);
  const sprints = CALENDAR.filter((race) => race.sprint).length;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "calendar.kicker", { count: CALENDAR.length, sprints })}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "calendar.title", { season: SEASON })}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "calendar.lead")}
        </p>
      </header>

      <CalendarBoard />
    </div>
  );
}
