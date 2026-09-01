import { ArrowRight, Flame, MessagesSquare, Trophy } from "lucide-react";
import Link from "next/link";
import { Hero } from "@/components/f1/Hero";
import { NewsFeed } from "@/components/f1/NewsFeed";
import { RaceCar } from "@/components/f1/RaceCar";
import { Reveal } from "@/components/ui/Reveal";
import {
  CALENDAR,
  DRIVERS,
  nextRace,
  ROUNDS_DONE,
  SEASON,
  STANDINGS_UPDATED,
  TEAMS,
  teamById,
} from "@/lib/f1/data";
import { formatDate, formatRaceRange } from "@/lib/f1/format";
import { getNews, newsTopics } from "@/lib/f1/news";
import { loc } from "@/lib/f1/types";
import { normalizeLang, t } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";

export const revalidate = 900;

const TICKER = [
  ...DRIVERS.map((driver) => ({ driver, key: `lap1-${driver.id}` })),
  ...DRIVERS.map((driver) => ({ driver, key: `lap2-${driver.id}` })),
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);
  const news = await getNews(9);
  const topics = newsTopics(news);
  const race = nextRace();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = CALENDAR.filter((item) => item.end >= today).slice(0, 4);
  const href = (path: string) => localePath(lang, path);

  return (
    <>
      <Hero race={race} lang={lang} />

      <div className="relative overflow-hidden border-y border-white/10 bg-[#0e0e14] py-3">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {TICKER.map(({ driver, key }) => (
            <span
              key={key}
              className="flex items-center gap-2.5 text-sm text-white/50"
            >
              <span className="font-mono text-xs text-white/30">
                P{driver.position}
              </span>
              <span className="font-semibold text-white/80">
                {driver.shortName}
              </span>
              <span>{driver.flag}</span>
              <span className="font-mono text-[var(--f1-red)]">{driver.points}</span>
              <span
                className="h-3 w-3 rounded-full"
                style={{ background: teamById(driver.teamId)?.color }}
              />
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
              <Flame className="h-3.5 w-3.5" />
              {t(lang, "home.newsKicker")}
            </p>
            <h2 className="mt-3 text-2xl font-black sm:text-4xl">
              {t(lang, "home.newsTitle")}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/45">
              {t(lang, "home.newsLead")}
            </p>
          </div>
          <Link
            href={href("/news")}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--f1-red)]/60"
          >
            {t(lang, "home.allNews")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-8">
          <NewsFeed items={news} topics={topics} compact />
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0e0e14]">
        <div className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-20 lg:grid-cols-2">
          <Reveal>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
              <Trophy className="h-3.5 w-3.5" />
              {t(lang, "home.championship", { season: SEASON })}
            </p>
            <h2 className="mt-3 text-2xl font-black sm:text-4xl">
              {t(lang, "home.standingsTitle", { done: ROUNDS_DONE })}
            </h2>
            <p className="mt-2 text-sm text-white/45">
              {t(lang, "home.standingsLead", {
                date: formatDate(STANDINGS_UPDATED, lang),
              })}
            </p>

            <ul className="mt-8 space-y-2.5">
              {DRIVERS.slice(0, 5).map((driver, index) => {
                const team = teamById(driver.teamId);
                return (
                  <li
                    key={driver.id}
                    style={{ animationDelay: `${index * 70}ms` }}
                    className="animate-slide-in-left relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
                  >
                    <span
                      className="absolute inset-y-0 left-0 w-1"
                      style={{ background: team?.color }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 opacity-10"
                      style={{
                        width: `${(driver.points / DRIVERS[0].points) * 100}%`,
                        background: team?.color,
                      }}
                    />
                    <div className="relative flex items-center gap-4 px-5 py-3">
                      <span className="font-mono text-lg font-black text-white/70">
                        {driver.position}
                      </span>
                      <span className="flex-1 truncate text-sm font-semibold">
                        {driver.flag} {loc(driver.name, lang)}
                      </span>
                      <span className="hidden text-xs text-white/40 sm:block">
                        {team?.name}
                      </span>
                      <span className="font-mono text-lg font-black">
                        {driver.points}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href={href("/standings")}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--f1-accent)]"
            >
              {t(lang, "home.fullTable")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">
              {t(lang, "home.upcoming")}
            </p>
            <h2 className="mt-3 text-2xl font-black sm:text-4xl">
              {t(lang, "home.calendarTitle")}
            </h2>

            <ul className="mt-8 space-y-3">
              {upcoming.map((item, index) => (
                <li
                  key={item.round}
                  style={{ animationDelay: `${index * 70}ms` }}
                  className="animate-rise-in group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[var(--f1-red)]/40"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] font-mono text-lg font-black">
                    {String(item.round).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">
                      {item.flag} {loc(item.gp, lang)}
                    </p>
                    <p className="truncate text-xs text-white/40">
                      {loc(item.circuit, lang)} ·{" "}
                      {formatRaceRange(item.start, item.end, lang)}
                    </p>
                  </div>
                  {item.sprint ? (
                    <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                      {t(lang, "common.sprint")}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>

            <Link
              href={href("/calendar")}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--f1-accent)]"
            >
              {t(lang, "home.wholeSeason", { count: CALENDAR.length })}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
        <Reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1a0405] via-[#0e0e14] to-[var(--f1-carbon)] p-5 sm:p-8 md:p-12">
          <span className="animate-light-sweep pointer-events-none absolute -inset-y-16 left-0 w-40 bg-gradient-to-r from-transparent via-white/8 to-transparent" />
          <div className="relative grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
                <MessagesSquare className="h-3.5 w-3.5" />
                {t(lang, "home.communityKicker")}
              </p>
              <h2 className="text-balance mt-3 text-2xl font-black sm:text-4xl">
                {t(lang, "home.communityTitle")}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">
                {t(lang, "home.communityLead")}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                <Link
                  href={href("/register")}
                  className="rounded-full bg-[var(--f1-red)] px-6 py-3 text-sm font-semibold shadow-lg shadow-[var(--f1-red)]/25 transition-transform hover:scale-105"
                >
                  {t(lang, "home.createAccount")}
                </Link>
                <Link
                  href={href("/community")}
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white"
                >
                  {t(lang, "home.peekChat")}
                </Link>
              </div>
            </div>
            <div className="animate-car-drive-in">
              <RaceCar primary={TEAMS[0].color} idSuffix="cta" />
              <div className="asphalt mt-1 h-[6px] w-full animate-track-scroll rounded-full bg-white/10" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
