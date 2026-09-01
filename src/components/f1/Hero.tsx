import { ArrowRight, Flag, Radio } from "lucide-react";
import Link from "next/link";
import { Countdown } from "@/components/f1/Countdown";
import { RaceCar } from "@/components/f1/RaceCar";
import { DRIVERS, ROUNDS_DONE, ROUNDS_TOTAL, SEASON } from "@/lib/f1/data";
import { loc, type Race } from "@/lib/f1/types";
import { type Lang, t } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";

type Props = {
  race?: Race;
  lang: Lang;
};

export function Hero({ race, lang }: Props) {
  const leader = DRIVERS[0];
  const second = DRIVERS[1];
  const gap = leader.points - second.points;
  const href = (path: string) => localePath(lang, path);

  return (
    <section className="relative min-h-[86svh] overflow-hidden pt-[var(--header-h)] sm:min-h-[92vh]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(225,6,0,0.35),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,120,255,0.18),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 right-0">
        {[18, 34, 52, 68, 82].map((top, index) => (
          <span
            key={top}
            className="animate-speed-line absolute h-px w-1/3 bg-gradient-to-r from-transparent via-[var(--f1-red)]/70 to-transparent"
            style={{
              top: `${top}%`,
              animationDelay: `${index * 0.42}s`,
              animationDuration: `${1.7 + index * 0.25}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid grid-cols-1 max-w-7xl gap-8 px-4 pb-12 pt-6 sm:gap-12 sm:px-6 sm:pb-16 sm:pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-16">
        <div>
          <span className="animate-rise-in inline-flex items-center gap-2 rounded-full border border-[var(--f1-red)]/40 bg-[var(--f1-red)]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--f1-accent)] sm:px-3.5 sm:text-[11px] sm:tracking-[0.22em]">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            {t(lang, "hero.badge", {
              season: SEASON,
              done: ROUNDS_DONE,
              total: ROUNDS_TOTAL,
            })}
          </span>

          <h1
            className="animate-rise-in text-balance mt-5 text-[2rem] font-black uppercase leading-[0.95] tracking-tight sm:mt-6 sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            {t(lang, "hero.title1")}
            <span className="block bg-gradient-to-r from-[var(--f1-red)] via-[var(--f1-accent)] to-white bg-clip-text text-transparent">
              {t(lang, "hero.title2")}
            </span>
          </h1>

          <p
            className="animate-rise-in mt-4 max-w-xl text-sm leading-relaxed text-white/55 sm:mt-6 sm:text-base md:text-lg"
            style={{ animationDelay: "220ms" }}
          >
            {t(lang, "hero.lead")}
          </p>

          <div
            className="animate-rise-in mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <Link
              href={href("/news")}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--f1-red)] px-5 py-2.5 text-sm font-semibold shadow-lg shadow-[var(--f1-red)]/30 transition-transform hover:scale-105 sm:px-6 sm:py-3"
            >
              {t(lang, "hero.ctaNews")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={href("/community")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white sm:px-6 sm:py-3"
            >
              <Flag className="h-4 w-4" />
              {t(lang, "hero.ctaCommunity")}
            </Link>
          </div>

          <dl
            className="animate-rise-in mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:mt-12 sm:gap-4 sm:pt-6"
            style={{ animationDelay: "420ms" }}
          >
            <div>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-white/35 sm:text-[11px] sm:tracking-[0.18em]">
                {t(lang, "hero.leader")}
              </dt>
              <dd className="mt-1 text-sm font-bold text-white">
                {loc(leader.name, lang)}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-white/35 sm:text-[11px] sm:tracking-[0.18em]">
                {t(lang, "common.points")}
              </dt>
              <dd className="mt-1 font-mono text-sm font-bold text-white">
                {leader.points}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-white/35 sm:text-[11px] sm:tracking-[0.18em]">
                {t(lang, "hero.gap")}
              </dt>
              <dd className="mt-1 font-mono text-sm font-bold text-[var(--f1-red)]">
                +{gap}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-6 sm:p-8">
            <span className="animate-light-sweep pointer-events-none absolute -inset-y-10 left-0 w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="relative">
              <div className="animate-car-drive-in relative">
                <RaceCar idSuffix="hero" />
                <span className="animate-tyre-smoke absolute bottom-3 left-[22%] h-10 w-10 rounded-full bg-white/25 blur-md" />
                <span
                  className="animate-tyre-smoke absolute bottom-3 left-[72%] h-12 w-12 rounded-full bg-white/20 blur-md"
                  style={{ animationDelay: "0.4s" }}
                />
              </div>
              <div className="asphalt mt-1 h-[6px] w-full animate-track-scroll rounded-full bg-white/10" />
            </div>

            {race ? (
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4 sm:mt-8 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/35 sm:text-[11px] sm:tracking-[0.24em]">
                      {t(lang, "hero.nextRound", { round: race.round })}
                    </p>
                    <p className="mt-1.5 text-lg font-bold leading-tight">
                      {race.flag} {loc(race.gp, lang)}
                    </p>
                    <p className="text-sm text-white/45">
                      {loc(race.circuit, lang)} · {loc(race.city, lang)}
                    </p>
                  </div>
                  {race.sprint ? (
                    <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                      {t(lang, "common.sprint")}
                    </span>
                  ) : null}
                </div>
                <div className="mt-4 sm:mt-5">
                  <Countdown target={`${race.start}T12:00:00Z`} />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
