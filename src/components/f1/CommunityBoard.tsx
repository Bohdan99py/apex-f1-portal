"use client";

import { Activity, Brain, MessagesSquare, Trophy } from "lucide-react";
import { useState } from "react";
import { ChatRoom } from "@/components/f1/ChatRoom";
import { CommunityPulse } from "@/components/f1/CommunityPulse";
import { F1Quiz } from "@/components/f1/F1Quiz";
import { PollBoard } from "@/components/f1/PollBoard";
import { useLang } from "@/contexts/lang-context";
import type { DictKey } from "@/lib/i18n-site/dict";
import { cn } from "@/lib/utils";

type TabId = "chat" | "poll" | "quiz" | "pulse";

const TABS: { id: TabId; key: DictKey; icon: typeof MessagesSquare }[] = [
  { id: "chat", key: "community.tabChat", icon: MessagesSquare },
  { id: "poll", key: "community.tabPoll", icon: Trophy },
  { id: "quiz", key: "community.tabQuiz", icon: Brain },
  { id: "pulse", key: "community.tabPulse", icon: Activity },
];

export function CommunityBoard() {
  const { t } = useLang();
  const [tab, setTab] = useState<TabId>("chat");

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
              tab === item.id
                ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white shadow-lg shadow-[var(--f1-red)]/25"
                : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
            )}
          >
            <item.icon className="h-4 w-4" />
            {t(item.key)}
          </button>
        ))}
      </div>

      {tab === "chat" ? <ChatRoom /> : null}
      {tab === "poll" ? <PollBoard /> : null}
      {tab === "quiz" ? <F1Quiz /> : null}
      {tab === "pulse" ? <CommunityPulse /> : null}
    </div>
  );
}
