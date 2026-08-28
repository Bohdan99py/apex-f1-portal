"use client";

import { Activity, Brain, Medal, MessagesSquare, Trophy } from "lucide-react";
import { useState } from "react";
import { AchievementsBoard } from "@/components/f1/AchievementsBoard";
import { ChatSection } from "@/components/f1/ChatSection";
import { CommunityPulse } from "@/components/f1/CommunityPulse";
import { F1Quiz } from "@/components/f1/F1Quiz";
import { PollBoard } from "@/components/f1/PollBoard";
import { useLang } from "@/contexts/lang-context";
import type { DictKey } from "@/lib/i18n-site/dict";
import { cn } from "@/lib/utils";

type TabId = "chat" | "poll" | "quiz" | "achievements" | "pulse";

type Tab = {
  id: TabId;
  key: DictKey;
  desc: DictKey;
  icon: typeof MessagesSquare;
};

type Group = { key: DictKey; items: Tab[] };

const GROUPS: Group[] = [
  {
    key: "community.groupTalk",
    items: [
      {
        id: "chat",
        key: "community.tabChat",
        desc: "community.tabChatDesc",
        icon: MessagesSquare,
      },
    ],
  },
  {
    key: "community.groupPlay",
    items: [
      {
        id: "poll",
        key: "community.tabPoll",
        desc: "community.tabPollDesc",
        icon: Trophy,
      },
      {
        id: "quiz",
        key: "community.tabQuiz",
        desc: "community.tabQuizDesc",
        icon: Brain,
      },
      {
        id: "achievements",
        key: "community.tabAchievements",
        desc: "community.tabAchievementsDesc",
        icon: Medal,
      },
    ],
  },
  {
    key: "community.groupPeople",
    items: [
      {
        id: "pulse",
        key: "community.tabPulse",
        desc: "community.tabPulseDesc",
        icon: Activity,
      },
    ],
  },
];

const ALL_TABS = GROUPS.flatMap((group) => group.items);

export function CommunityBoard() {
  const { t } = useLang();
  const [tab, setTab] = useState<TabId>("chat");
  const active = ALL_TABS.find((item) => item.id === tab) ?? ALL_TABS[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,15rem)_1fr] lg:items-start">
      {/* Мобільна версія: рядок чипів. Десктоп: колонка з групами й описами. */}
      <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0">
        {GROUPS.map((group) => (
          <div
            key={group.key}
            className="contents lg:mt-5 lg:block lg:first:mt-0"
          >
            <p className="hidden px-3 pb-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-white/25 lg:block">
              {t(group.key)}
            </p>
            {group.items.map((item) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "shrink-0 rounded-xl border px-3.5 py-2 text-left transition-all duration-300 lg:flex lg:w-full lg:items-start lg:gap-3 lg:px-3 lg:py-2.5",
                    selected
                      ? "border-[var(--f1-red)] bg-[var(--f1-red)]/12 text-white lg:border-[var(--f1-red)]/60"
                      : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
                  )}
                >
                  <item.icon
                    className={cn(
                      "hidden h-4 w-4 shrink-0 lg:mt-0.5 lg:block",
                      selected ? "text-[var(--f1-red)]" : "text-white/40",
                    )}
                  />
                  <span className="lg:min-w-0 lg:flex-1">
                    <span className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold lg:whitespace-normal">
                      <item.icon className="h-4 w-4 lg:hidden" />
                      {t(item.key)}
                    </span>
                    <span className="mt-0.5 hidden text-[11px] leading-snug text-white/35 lg:block">
                      {t(item.desc)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <section>
        <header className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
          <h2 className="flex items-center gap-2.5 text-lg font-black">
            <active.icon className="h-5 w-5 text-[var(--f1-red)]" />
            {t(active.key)}
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/25">
            {t(active.desc)}
          </p>
        </header>

        {tab === "chat" ? <ChatSection /> : null}
        {tab === "poll" ? <PollBoard /> : null}
        {tab === "quiz" ? <F1Quiz /> : null}
        {tab === "achievements" ? <AchievementsBoard /> : null}
        {tab === "pulse" ? <CommunityPulse /> : null}
      </section>
    </div>
  );
}
