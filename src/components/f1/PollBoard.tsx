"use client";

import { Flag, MapPin } from "lucide-react";
import { useMemo } from "react";
import { PollCard, type PollOption } from "@/components/f1/PollCard";
import {
  driverPollOption,
  RaceWinnerPoll,
} from "@/components/f1/RaceWinnerPoll";
import { useLang } from "@/contexts/lang-context";
import { CALENDAR, DRIVERS, nextRace, SEASON } from "@/lib/f1/data";
import { loc } from "@/lib/f1/types";

const CIRCUIT_ROUNDS = [6, 9, 10, 13, 17, 20];

export function PollBoard() {
  const { lang, t } = useLang();
  const race = useMemo(() => nextRace(), []);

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
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-start">
      {race ? <RaceWinnerPoll round={race.round} /> : null}

      <PollCard
        pollKey={`champion-${SEASON}`}
        kicker={t("poll.championKicker")}
        title={t("poll.championTitle", { season: SEASON })}
        meta={t("poll.championMeta")}
        icon={<Flag className="h-3.5 w-3.5" />}
        options={DRIVERS.slice(0, 6).map((driver) =>
          driverPollOption(driver.id, lang),
        )}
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
