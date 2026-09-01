import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { ChampionshipTrack } from "@/components/f1/ChampionshipTrack";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { CALENDAR, DRIVERS, driverImage, teamById } from "@/lib/f1/data";
import { driverInfo } from "@/lib/f1/driver-info";
import { DRIVER_PHOTOS } from "@/lib/f1/media";
import { driverSeason, driverStats } from "@/lib/f1/standings";
import { loc } from "@/lib/f1/types";
import { type DictKey, type Lang, t as translate } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

/**
 * Серверний компонент: увесь важкий сезонний масив лишається на сервері,
 * у браузер їде готовий HTML і лише клієнтський PhotoSlot для фото з Лабораторії.
 */
export function DriverProfile({
  driverId,
  lang,
}: {
  driverId: string;
  lang: Lang;
}) {
  const t = (key: DictKey, vars?: Record<string, string | number>) =>
    translate(lang, key, vars);
  const driver = DRIVERS.find((item) => item.id === driverId);
  if (!driver) return null;

  const team = teamById(driver.teamId);
  const info = driverInfo(driver.id);
  const stats = driverStats(driver.id);
  const season = driverSeason(driver.id);
  const credit = DRIVER_PHOTOS[driver.id];
  const mate = DRIVERS.find(
    (item) => item.teamId === driver.teamId && item.id !== driver.id,
  );
  const color = team?.color ?? "var(--f1-red)";

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-[calc(var(--header-h)+1.5rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+2rem)]">
      <Link
        href={localePath(lang, "/drivers")}
        className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("drivers.backToList")}
      </Link>

      <header className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,240px)_1fr] sm:items-end">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[16rem] overflow-hidden rounded-3xl border border-white/10 sm:mx-0 sm:max-w-none">
          <PhotoSlot
            imageKey={`driver:${driver.id}`}
            src={driverImage(driver.id)}
            alt={loc(driver.name, lang)}
            sizes="(max-width: 640px) 256px, 240px"
            color={color}
            badge={driver.shortName}
            className="object-[50%_18%]"
          />
          <span
            className="absolute bottom-3 right-4 font-mono text-4xl font-black opacity-70 sm:text-5xl"
            style={{ color }}
          >
            {driver.number}
          </span>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">
            {team?.name} · {loc(driver.country, lang)}
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-5xl">
            {driver.flag} {loc(driver.name, lang)}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-white/50">
            <span
              className="rounded-full px-3 py-1 font-mono font-bold"
              style={{ background: `${color}22`, color }}
            >
              P{driver.position}
            </span>
            <span className="font-mono">
              {driver.points} {t("common.points")}
            </span>
            {info ? (
              <span>
                · {t("driver.debut")} {info.debut}
              </span>
            ) : null}
          </p>
        </div>
      </header>

      <section className="mt-8">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: t("driver.wins"), value: stats.wins },
            { label: t("driver.podiums"), value: stats.podiums },
            { label: t("calendar.pole"), value: stats.poles },
            { label: t("driver.fastestLaps"), value: stats.fastestLaps },
            { label: t("driver.retirements"), value: stats.retirements },
            {
              label: t("driver.bestFinish"),
              value: stats.bestFinish ? `P${stats.bestFinish}` : "—",
            },
          ].map((row) => (
            <div
              key={row.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <dt className="text-[10px] uppercase tracking-[0.16em] text-white/35">
                {row.label}
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-black">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
        <ChampionshipTrack driverId={driver.id} color={color} lang={lang} />

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
            {t("driver.season")}
          </h3>
          <ul className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
            {season.map((entry) => {
              const race = CALENDAR.find((item) => item.round === entry.round);
              const dnf = entry.status === "dnf";
              const podium = (entry.position ?? 99) <= 3;
              return (
                <li key={entry.round}>
                  <Link
                    href={localePath(lang, `/races/${entry.round}`)}
                    prefetch={false}
                    title={race ? loc(race.gp, lang) : `R${entry.round}`}
                    className={cn(
                      "flex flex-col items-center gap-1 rounded-lg border py-2 transition-colors",
                      dnf
                        ? "border-red-400/40 bg-red-400/10 text-red-300"
                        : podium
                          ? "border-white/20 text-white"
                          : "border-white/10 text-white/60 hover:border-white/30",
                    )}
                    style={
                      podium && !dnf
                        ? {
                            background: `${color}1f`,
                            borderColor: `${color}66`,
                          }
                        : undefined
                    }
                  >
                    <span className="font-mono text-[10px] text-white/30">
                      {entry.round}
                    </span>
                    <span className="font-mono text-sm font-black">
                      {dnf ? "—" : entry.position}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[11px] text-white/30">
            {t("driver.seasonHint")}
          </p>
        </div>
      </section>

      {info ? (
        <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
              {t("teams.history")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {loc(info.history, lang)}
            </p>
            {mate ? (
              <p className="mt-4 border-t border-white/10 pt-4 text-sm text-white/50">
                {t("driver.teammate")}:{" "}
                <Link
                  href={localePath(lang, `/drivers/${mate.id}`)}
                  prefetch={false}
                  className="font-semibold text-white/85 hover:underline"
                >
                  {mate.flag} {loc(mate.name, lang)}
                </Link>{" "}
                <span className="font-mono text-white/35">({mate.points})</span>
              </p>
            ) : null}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
            <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
              <Sparkles className="h-3.5 w-3.5 text-[var(--f1-accent)]" />
              {t("driver.facts")}
            </h3>
            <ul className="mt-3 space-y-2">
              {info.facts.map((fact) => (
                <li
                  key={loc(fact, "en")}
                  className="flex gap-3 text-sm leading-relaxed text-white/60"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: color }}
                  />
                  {loc(fact, lang)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {credit ? (
        <p className="mt-6 text-[11px] text-white/30">
          {t("common.photo")}: {credit.author} · {credit.license} ·{" "}
          <a
            href={credit.page}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-white/60"
          >
            Wikimedia Commons
          </a>
        </p>
      ) : null}
    </div>
  );
}
