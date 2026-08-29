"use client";

import { Trophy } from "lucide-react";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { PollCard, type PollOption } from "@/components/f1/PollCard";
import { useLang } from "@/contexts/lang-context";
import {
  CALENDAR,
  DRIVERS,
  driverById,
  driverImage,
  teamById,
} from "@/lib/f1/data";
import { formatRaceRange } from "@/lib/f1/format";
import { winnerOf, winnerPollKey } from "@/lib/f1/predictions";
import { useRound } from "@/lib/f1/season-client";
import { loc } from "@/lib/f1/types";
import type { Lang } from "@/lib/i18n-site/dict";

export function driverPollOption(id: string, lang: Lang): PollOption {
  const driver = DRIVERS.find((item) => item.id === id);
  const team = driver ? teamById(driver.teamId) : undefined;
  return {
    id,
    label: driver ? `${driver.flag} ${loc(driver.name, lang)}` : id,
    sub: team?.name,
    color: team?.color ?? "var(--f1-red)",
    media: driver ? (
      <PhotoSlot
        imageKey={`driver:${driver.id}`}
        src={driverImage(driver.id)}
        alt={loc(driver.name, lang)}
        sizes="40px"
        color={team?.color ?? "var(--f1-red)"}
        badge={driver.shortName}
      />
    ) : undefined,
  };
}

export function RaceWinnerPoll({ round }: { round: number }) {
  const { lang, t } = useLang();
  const { result } = useRound(round);
  const race = CALENDAR.find((item) => item.round === round);
  if (!race) return null;

  const winnerId = winnerOf(result);
  const winner = winnerId ? driverById(winnerId) : undefined;
  const base = `${formatRaceRange(race.start, race.end, lang)} · ${loc(race.circuit, lang)}`;

  return (
    <PollCard
      pollKey={winnerPollKey(race.round)}
      kicker={t("poll.kicker")}
      title={`${race.flag} ${loc(race.gp, lang)}`}
      meta={
        winner
          ? `${base} · ${t("race.pollWon", {
              name: `${winner.flag} ${loc(winner.name, lang)}`,
            })}`
          : base
      }
      icon={<Trophy className="h-3.5 w-3.5" />}
      options={DRIVERS.slice(0, 8).map((driver) =>
        driverPollOption(driver.id, lang),
      )}
    />
  );
}
