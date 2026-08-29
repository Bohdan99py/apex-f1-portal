"use client";

import { ArrowRight, MessagesSquare, Trophy } from "lucide-react";
import Link from "next/link";
import { ChatRoom } from "@/components/f1/ChatRoom";
import { RaceWinnerPoll } from "@/components/f1/RaceWinnerPoll";
import { useLang } from "@/contexts/lang-context";
import { CALENDAR } from "@/lib/f1/data";
import { raceChatRoom } from "@/lib/f1/predictions";
import { loc } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";

const HEADING =
  "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40";

export function RaceCommunity({ round }: { round: number }) {
  const { lang, t } = useLang();
  const race = CALENDAR.find((item) => item.round === round);
  if (!race) return null;

  const gp = loc(race.gp, lang);

  return (
    <>
      <section
        id="prediction"
        className="mt-10 scroll-mt-[calc(var(--header-h)+4.5rem)]"
      >
        <h2 className={HEADING}>
          <Trophy className="h-3.5 w-3.5 text-[var(--f1-red)]" />
          {t("race.predictionTitle")}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/45">
          {t("race.predictionLead")}
        </p>
        <div className="mt-4">
          <RaceWinnerPoll round={round} />
        </div>
      </section>

      <section
        id="chat"
        className="mt-10 scroll-mt-[calc(var(--header-h)+4.5rem)]"
      >
        <h2 className={HEADING}>
          <MessagesSquare className="h-3.5 w-3.5 text-[var(--f1-red)]" />
          {t("race.chatTitle")}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/45">
          {t("race.chatLead")}
        </p>
        <div className="mt-4">
          <ChatRoom
            room={raceChatRoom(round)}
            title={`${race.flag} ${gp}`}
            subtitle={t("race.chatSubtitle")}
          />
        </div>
        <Link
          href={localePath(lang, "/community/chat")}
          prefetch={false}
          className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/40 transition-colors hover:text-white"
        >
          {t("race.chatAllTopics")}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </>
  );
}
