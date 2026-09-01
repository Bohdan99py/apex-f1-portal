"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import type { DictKey } from "@/lib/i18n-site/dict";

type Props = {
  target: string;
  labelKey?: DictKey;
};

const UNITS = [
  { key: "days", label: "countdown.days" },
  { key: "hours", label: "countdown.hours" },
  { key: "minutes", label: "countdown.minutes" },
  { key: "seconds", label: "countdown.seconds" },
] as const;

function diff(target: string) {
  const ms = new Date(target).getTime() - Date.now();
  const safe = Math.max(ms, 0);
  return {
    days: Math.floor(safe / 86_400_000),
    hours: Math.floor((safe / 3_600_000) % 24),
    minutes: Math.floor((safe / 60_000) % 60),
    seconds: Math.floor((safe / 1000) % 60),
  };
}

export function Countdown({ target, labelKey = "countdown.title" }: Props) {
  const { t } = useLang();
  const [value, setValue] = useState(() => diff(target));
  const [live, setLive] = useState(false);

  useEffect(() => {
    setLive(true);
    setValue(diff(target));
    const id = window.setInterval(() => setValue(diff(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <div className="w-full">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">
        {t(labelKey)}
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {UNITS.map((unit) => (
          <div
            key={unit.key}
            className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-1.5 py-2.5 text-center sm:px-2 sm:py-3"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--f1-red)] to-transparent" />
            <span className="block font-mono text-xl font-bold tabular-nums text-white sm:text-3xl">
              {live ? String(value[unit.key]).padStart(2, "0") : "--"}
            </span>
            <span className="mt-1 block truncate text-[9px] uppercase tracking-[0.06em] text-white/40 sm:text-[10px] sm:tracking-[0.16em]">
              {t(unit.label)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
