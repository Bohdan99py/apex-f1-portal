"use client";

import { Flag, MapPin, Trophy } from "lucide-react";
import { useMemo } from "react";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { PollCard, type PollOption } from "@/components/f1/PollCard";
import { useLang } from "@/contexts/lang-context";
import {
  CALENDAR,
  DRIVERS,
  driverImage,
  nextRace,
  SEASON,
  teamById,
} from "@/lib/f1/data";
import { formatRaceRange } from "@/lib/f1/format";
import { loc } from "@/lib/f1/types";

const CIRCUIT_ROUNDS = [6, 9, 10, 13, 17, 20];

export function PollBoard() {
  const { lang, t } = useLang();
  const race = useMemo(() => nextRace(), []);

  const driverOption = (id: string): PollOption => {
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
  };

  const circuitOptions: PollOption[] = CIRCUIT_ROUNDS.map((round) => {
    const item = CALENDAR.find((entry) => entry.round === round);
    return {
      id: `r${round}`,
      label: item ? `${item.flag} ${loc(item.circuit, lang)}` : `R${round}`,
      sub: item ? loc(item.country, lang) : undefined,
      color: "#64c4ff",
    };
  });

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
      {race ? (
        <PollCard
          pollKey={`winner-r${race.round}`}
          kicker={t("poll.kicker")}
          title={`${race.flag} ${loc(race.gp, lang)}`}
          meta={`${formatRaceRange(race.start, race.end, lang)} · ${loc(race.circuit, lang)}`}
          icon={<Trophy className="h-3.5 w-3.5" />}
          options={DRIVERS.slice(0, 8).map((driver) => driverOption(driver.id))}
        />
      ) : null}

      <PollCard
        pollKey={`champion-${SEASON}`}
        kicker={t("poll.championKicker")}
        title={t("poll.championTitle", { season: SEASON })}
        meta={t("poll.championMeta")}
        icon={<Flag className="h-3.5 w-3.5" />}
        options={DRIVERS.slice(0, 6).map((driver) => driverOption(driver.id))}
      />

      <PollCard
        pollKey={`circuit-${SEASON}`}
        kicker={t("poll.circuitKicker")}
        title={t("poll.circuitTitle")}
        meta={t("poll.circuitMeta")}
        icon={<MapPin className="h-3.5 w-3.5" />}
        options={circuitOptions}
      />
    </div>
  );
}
