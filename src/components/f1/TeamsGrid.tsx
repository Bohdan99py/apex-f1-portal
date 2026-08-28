"use client";

import { useState } from "react";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, driverImage, TEAMS, teamImage } from "@/lib/f1/data";
import { TEAM_PHOTOS } from "@/lib/f1/media";
import { loc, type Team } from "@/lib/f1/types";

export function TeamsGrid() {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState<Team | null>(null);
  const roster = selected
    ? DRIVERS.filter((driver) => driver.teamId === selected.id)
    : [];
  const credit = selected ? TEAM_PHOTOS[selected.id] : undefined;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
            <div className="relative h-44 overflow-hidden">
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
              <span className="absolute right-4 top-4 font-mono text-4xl font-black text-white/25 drop-shadow-lg">
                {String(team.position).padStart(2, "0")}
              </span>
              <span className="absolute bottom-3 left-4 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur">
                {team.carModel}
              </span>
            </div>

            <div className="p-5">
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
                <h2 className="mt-2 text-3xl font-black">
                  {selected.name}{" "}
                  <span style={{ color: selected.color }}>{selected.carModel}</span>
                </h2>
                <p className="mt-1 text-sm text-white/55">{selected.fullName}</p>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <dl className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: t("teams.base"), value: loc(selected.base, lang) },
                  {
                    label: t("teams.principal"),
                    value: loc(selected.teamPrincipal, lang),
                  },
                  { label: t("common.points"), value: String(selected.points) },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                      {row.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {roster.length ? (
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                    {t("teams.roster")}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {roster.map((driver) => (
                      <li
                        key={driver.id}
                        className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-3"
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
    </div>
  );
}
