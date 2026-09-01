"use client";

import { ExternalLink, ShoppingBag, Sparkles } from "lucide-react";
import { useState } from "react";
import { DriverModal } from "@/components/f1/DriverModal";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, driverImage, TEAMS, teamImage } from "@/lib/f1/data";
import { TEAM_PHOTOS } from "@/lib/f1/media";
import { teamInfo } from "@/lib/f1/team-info";
import { teamLinks } from "@/lib/f1/team-links";
import { type Driver, loc, type Team } from "@/lib/f1/types";

export function TeamsGrid() {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState<Team | null>(null);
  const [driver, setDriver] = useState<Driver | null>(null);
  const roster = selected
    ? DRIVERS.filter((driver) => driver.teamId === selected.id)
    : [];
  const credit = selected ? TEAM_PHOTOS[selected.id] : undefined;
  const info = selected ? teamInfo(selected.id) : undefined;
  const links = selected ? teamLinks(selected.id) : undefined;

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TEAMS.map((team, index) => (
          <button
            key={team.id}
            type="button"
            onClick={() => setSelected(team)}
            style={{ animationDelay: `${index * 55}ms` }}
            className="animate-rise-in group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25"
          >
            <span
              className="absolute inset-x-0 top-0 z-10 h-1"
              style={{ background: team.color }}
            />
            <div className="relative h-56 overflow-hidden sm:h-48 lg:h-44">
              <PhotoSlot
                imageKey={`team:${team.id}`}
                src={teamImage(team.id)}
                alt={`${team.name} ${team.carModel}`}
                sizes="(max-width: 640px) 100vw, 380px"
                color={team.color}
                badge={team.carModel}
                className="transition-transform duration-700 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-45"
                style={{
                  background: `linear-gradient(180deg, transparent 25%, ${team.accent}dd 100%)`,
                }}
              />
              <span className="absolute right-4 top-4 font-mono text-3xl font-black text-white/25 drop-shadow-lg sm:text-4xl">
                {String(team.position).padStart(2, "0")}
              </span>
              <span className="absolute bottom-3 left-4 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur">
                {team.carModel}
              </span>
            </div>

            <div className="p-4 sm:p-5">
              <h3 className="text-lg font-black">{team.name}</h3>
              <p className="mt-1 text-xs text-white/40">{team.fullName}</p>
              <div className="mt-4 flex items-end justify-between">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/35">
                  {t("teams.constructorPoints")}
                </span>
                <span
                  className="font-mono text-2xl font-black"
                  style={{ color: team.color }}
                >
                  {team.points}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)}>
        {selected ? (
          <div>
            <div className="relative h-60 w-full overflow-hidden sm:h-80">
              <PhotoSlot
                imageKey={`team:${selected.id}`}
                src={teamImage(selected.id)}
                alt={`${selected.name} ${selected.carModel}`}
                sizes="768px"
                color={selected.color}
                badge={selected.carModel}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, transparent 30%, var(--f1-surface) 96%)`,
                }}
              />
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/55">
                  {t("teams.position", { pos: selected.position })}
                </p>
                <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                  {selected.name}{" "}
                  <span style={{ color: selected.color }}>
                    {selected.carModel}
                  </span>
                </h2>
                <p className="mt-1 text-sm text-white/55">
                  {selected.fullName}
                </p>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              {links ? (
                <div className="flex flex-wrap gap-2">
                  <a
                    href={links.store}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
                    style={{
                      background: selected.color,
                      color: selected.accent,
                    }}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {t("teams.store")}
                  </a>
                  <a
                    href={links.site}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/70 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t("teams.site")}
                  </a>
                </div>
              ) : null}

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { label: t("teams.base"), value: loc(selected.base, lang) },
                  {
                    label: t("teams.principal"),
                    value: loc(selected.teamPrincipal, lang),
                  },
                  { label: t("common.points"), value: String(selected.points) },
                  ...(info
                    ? [
                        { label: t("teams.powerUnit"), value: info.powerUnit },
                        {
                          label: t("teams.founded"),
                          value: String(info.founded),
                        },
                        {
                          label: t("teams.firstEntry"),
                          value: String(info.firstEntry),
                        },
                        {
                          label: t("teams.driverTitles"),
                          value: String(info.driverTitles),
                        },
                        {
                          label: t("teams.constructorTitles"),
                          value: String(info.constructorTitles),
                        },
                      ]
                    : []),
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                      {row.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {info ? (
                <>
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                      {t("teams.history")}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {loc(info.history, lang)}
                    </p>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--f1-accent)]" />
                      {t("teams.facts")}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {info.facts.map((fact) => (
                        <li
                          key={loc(fact, "en")}
                          className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm leading-relaxed text-white/60"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ background: selected.color }}
                          />
                          {loc(fact, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}

              {roster.length ? (
                <div>
                  <h3 className="flex flex-wrap items-baseline gap-x-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                    {t("teams.roster")}
                    <span className="text-[10px] normal-case tracking-normal text-white/25">
                      {t("driver.openHint")}
                    </span>
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {roster.map((driver) => (
                      <li key={driver.id}>
                        <button
                          type="button"
                          onClick={() => setDriver(driver)}
                          className="flex w-full items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30"
                        >
                          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                            <PhotoSlot
                              imageKey={`driver:${driver.id}`}
                              src={driverImage(driver.id)}
                              alt={loc(driver.name, lang)}
                              sizes="56px"
                              color={selected.color}
                              badge={driver.shortName}
                            />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold">
                              {driver.flag} {loc(driver.name, lang)}
                            </p>
                            <p className="text-xs text-white/40">
                              #{driver.number} · P{driver.position}
                            </p>
                          </div>
                          <span className="font-mono text-lg font-black">
                            {driver.points}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/50">
                  {t("teams.noRoster")}
                </p>
              )}

              {credit ? (
                <p className="text-xs text-white/30">
                  {t("common.photo")}: {credit.author} ·{" "}
                  <a
                    href={credit.page}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline decoration-white/20 underline-offset-2 hover:text-white/60"
                  >
                    Wikimedia Commons, {credit.license}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>

      <DriverModal driver={driver} onClose={() => setDriver(null)} />
    </div>
  );
}
