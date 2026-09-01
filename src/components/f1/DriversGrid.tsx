"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, driverImage, TEAMS, teamById } from "@/lib/f1/data";
import { driverStats } from "@/lib/f1/standings";
import { loc } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";

export function DriversGrid() {
  const { lang, t } = useLang();
  const [team, setTeam] = useState("all");

  const teamOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t("standings.allTeams") },
      ...TEAMS.map((item) => ({
        value: item.id,
        label: item.name,
        color: item.color,
      })),
    ],
    [t],
  );

  const drivers = DRIVERS.filter(
    (driver) => team === "all" || driver.teamId === team,
  );

  return (
    <div>
      <CustomSelect
        options={teamOptions}
        value={team}
        onChange={setTeam}
        label={t("standings.filterTeam")}
        className="max-w-xs"
      />

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {drivers.map((driver, index) => {
          const driverTeam = teamById(driver.teamId);
          const stats = driverStats(driver.id);
          const color = driverTeam?.color ?? "var(--f1-red)";
          return (
            <Link
              key={driver.id}
              href={localePath(lang, `/drivers/${driver.id}`)}
              prefetch={false}
              style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
              className="animate-rise-in group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25"
            >
              <span
                className="absolute inset-x-0 top-0 z-10 h-1"
                style={{ background: color }}
              />
              <span className="relative block h-[19rem] overflow-hidden sm:h-60 lg:h-56">
                <PhotoSlot
                  imageKey={`driver:${driver.id}`}
                  src={driverImage(driver.id)}
                  alt={loc(driver.name, lang)}
                  sizes="(max-width: 640px) 100vw, 380px"
                  color={color}
                  badge={driver.shortName}
                  className="object-[50%_18%] transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 45%, var(--f1-surface) 98%)",
                  }}
                />
                <span
                  className="absolute right-4 top-4 font-mono text-3xl font-black opacity-60 sm:text-4xl"
                  style={{ color }}
                >
                  {driver.number}
                </span>
                {driver.reserve ? (
                  <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/75 backdrop-blur">
                    {t("driver.reserve")}
                  </span>
                ) : null}
                <span className="absolute bottom-3 left-4">
                  <span className="block text-lg font-black leading-tight">
                    {driver.flag} {loc(driver.name, lang)}
                  </span>
                  <span className="block text-xs text-white/50">
                    {driverTeam?.name}
                  </span>
                </span>
              </span>

              <span className="grid grid-cols-4 gap-2 p-4 text-center">
                {[
                  { label: `P${driver.position}`, sub: t("driver.position") },
                  { label: String(driver.points), sub: t("common.points") },
                  { label: String(stats.wins), sub: t("driver.wins") },
                  { label: String(stats.podiums), sub: t("driver.podiums") },
                ].map((cell) => (
                  <span key={cell.sub} className="block">
                    <span className="block font-mono text-lg font-black">
                      {cell.label}
                    </span>
                    <span className="block text-[9px] uppercase tracking-[0.14em] text-white/30">
                      {cell.sub}
                    </span>
                  </span>
                ))}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
