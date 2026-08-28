import { Activity, Brain, Medal, MessagesSquare, Trophy } from "lucide-react";
import type { DictKey } from "@/lib/i18n-site/dict";

export type CommunitySection = {
  id: string;
  path: string;
  key: DictKey;
  desc: DictKey;
  lead: DictKey;
  icon: typeof MessagesSquare;
};

/**
 * Кожен розділ спільноти — окрема сторінка, а не вкладка.
 * Три колонки на одному екрані (навігація + чат + правила) не вміщались
 * на ноутбуці, тому меню зверху, а вміст — на всю ширину.
 */
export const COMMUNITY_SECTIONS: CommunitySection[] = [
  {
    id: "chat",
    path: "/community/chat",
    key: "community.tabChat",
    desc: "community.tabChatDesc",
    lead: "community.chatLead",
    icon: MessagesSquare,
  },
  {
    id: "predictions",
    path: "/community/predictions",
    key: "community.tabPoll",
    desc: "community.tabPollDesc",
    lead: "community.pollLead",
    icon: Trophy,
  },
  {
    id: "quiz",
    path: "/community/quiz",
    key: "community.tabQuiz",
    desc: "community.tabQuizDesc",
    lead: "community.quizLead",
    icon: Brain,
  },
  {
    id: "achievements",
    path: "/community/achievements",
    key: "community.tabAchievements",
    desc: "community.tabAchievementsDesc",
    lead: "community.achLead",
    icon: Medal,
  },
  {
    id: "pulse",
    path: "/community/pulse",
    key: "community.tabPulse",
    desc: "community.tabPulseDesc",
    lead: "community.pulseLead",
    icon: Activity,
  },
];

export function communitySection(id: string): CommunitySection {
  return (
    COMMUNITY_SECTIONS.find((section) => section.id === id) ??
    COMMUNITY_SECTIONS[0]
  );
}
