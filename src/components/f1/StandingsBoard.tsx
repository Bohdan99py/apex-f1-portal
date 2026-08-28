"use client";

import { useMemo, useState } from "react";
import { DriverModal } from "@/components/f1/DriverModal";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, driverImage, TEAMS, teamById } from "@/lib/f1/data";
import { type Driver, loc } from "@/lib/f1/types";
import { cn } from "@/lib/utils";

export function StandingsBoard() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState<"drivers" | "teams">("drivers");
  const [team, setTeam] = useState("all");
  const [selected, setSelected] = useState<Driver | null>(null);

  const teamOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t("standings.allTeams") },
      ...TEAMS.map((item) => ({
        value: item.id,
        label: item.name,
        hint: `${item.points}`,
        color: item.color,
      })),
    ],
    [t],
  );

  const maxDriverPoints = DRIVERS[0].points;
  const maxTeamPoints = TEAMS[0].points;
  const drivers = DRIVERS.filter((d) => team === "all" || d.teamId === team);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
          {(
            [
              { key: "drivers", label: t("standings.drivers") },
              { key: "teams", label: t("standings.teams") },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300",
                tab === item.key
                  ? "bg-[var(--f1-red)] text-white shadow-lg shadow-[var(--f1-red)]/25"
                  : "text-white/50 hover:text-white",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "drivers" ? (
          <CustomSelect
            options={teamOptions}
            value={team}
            onChange={setTeam}
            label={t("standings.filterTeam")}
            className="sm:w-64"
          />
        ) : null}
      </div>

      {tab === "drivers" ? (
        <>
        <p className="mt-5 text-xs text-white/30">{t("driver.openHint")}</p>
        <ul className="mt-3 space-y-2.5">
          {drivers.map((driver, index) => {
            const driverTeam = teamById(driver.teamId);
            return (
              <li
                key={driver.id}
                style={{ animationDelay: `${index * 55}ms` }}
                className="animate-slide-in-left group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05]"
              >
                <span
                  className="absolute inset-y-0 left-0 w-1.5"
                  style={{ background: driverTeam?.color ?? "var(--f1-red)" }}
                />
                <div
                  className="absolute inset-y-0 left-0 opacity-[0.12] transition-all duration-700"
                  style={{
                    width: `${(driver.points / maxDriverPoints) * 100}%`,
                    background: `linear-gradient(90deg, ${driverTeam?.color ?? "var(--f1-red)"}, transparent)`,
                  }}
                />

                <button
                  type="button"
                  onClick={() => setSelected(driver)}
                  className="relative flex w-full items-center gap-4 p-3 pl-5 text-left sm:gap-5 sm:p-4 sm:pl-6"
                >
                  <span className="w-8 shrink-0 text-center font-mono text-xl font-black text-white/80 sm:text-2xl">
                    {driver.position}
                  </span>

                  <span className="relative hidden h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:block">
                    <PhotoSlot
                      imageKey={`driver:${driver.id}`}
                      src={driverImage(driver.id)}
                      alt={loc(driver.name, lang)}
                      sizes="64px"
                      color={driverTeam?.color ?? "var(--f1-red)"}
                      badge={driver.shortName}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold sm:text-base">
                      <span className="mr-2">{driver.flag}</span>
                      {loc(driver.name, lang)}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-white/40">
                      {driverTeam?.name} · #{driver.number} · {driver.shortName}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-mono text-xl font-black leading-none sm:text-2xl">
                      {driver.points}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/35">
                      {t("common.points")}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
        </>
      ) : (
        <ul className="mt-6 space-y-2.5">
          {TEAMS.map((item, index) => (
            <li
              key={item.id}
              style={{ animationDelay: `${index * 55}ms` }}
              className="animate-slide-in-left group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:border-white/25"
            >
              <span
                className="absolute inset-y-0 left-0 w-1.5"
                style={{ background: item.color }}
              />
              <div
                className="absolute inset-y-0 left-0 opacity-[0.12]"
                style={{
                  width: `${(item.points / maxTeamPoints) * 100}%`,
                  background: `linear-gradient(90deg, ${item.color}, transparent)`,
                }}
              />
              <div className="relative flex items-center gap-4 p-3 pl-5 sm:p-4 sm:pl-6">
                <span className="w-8 shrink-0 text-center font-mono text-xl font-black text-white/80 sm:text-2xl">
                  {item.position}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold sm:text-base">
                    {item.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-white/40">
                    {item.fullName} · {item.carModel}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-xl font-black leading-none sm:text-2xl">
                    {item.points}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/35">
                    {t("common.points")}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <DriverModal driver={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
