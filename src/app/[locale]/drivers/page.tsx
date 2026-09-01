import type { Metadata } from "next";
import { DriversGrid } from "@/components/f1/DriversGrid";
import { DRIVERS, ROUNDS_DONE, SEASON } from "@/lib/f1/data";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: `Formula 1 ${SEASON} drivers | Apex`,
  description:
    "Every driver on the 2026 grid: points, wins, podiums, season-by-season results and career facts.",
};

export default async function DriversPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "drivers.kicker", {
            count: DRIVERS.length,
            done: ROUNDS_DONE,
          })}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "drivers.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "drivers.lead")}
        </p>
      </header>

      <DriversGrid />
    </div>
  );
}
