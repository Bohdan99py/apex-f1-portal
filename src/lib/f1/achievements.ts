import type { Localized } from "@/lib/f1/types";

/**
 * Досягнення рахуються з реальної активності в базі, окремої таблиці немає:
 * що людина зробила — те й видно, підкрутити лічильник неможливо.
 */
export type FanStats = {
  comments: number;
  chatMessages: number;
  likesGiven: number;
  likesReceived: number;
  votes: number;
  topics: number;
  daysHere: number;
  hasTeam: boolean;
  hasBio: boolean;
};

export const EMPTY_STATS: FanStats = {
  comments: 0,
  chatMessages: 0,
  likesGiven: 0,
  likesReceived: 0,
  votes: 0,
  topics: 0,
  daysHere: 0,
  hasTeam: false,
  hasBio: false,
};

export type AchievementTier = "bronze" | "silver" | "gold";

export type Achievement = {
  id: string;
  emoji: string;
  tier: AchievementTier;
  title: Localized;
  text: Localized;
  goal: number;
  value: (stats: FanStats) => number;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "welcome",
    emoji: "🪪",
    tier: "bronze",
    title: { uk: "Перепустка в падок", en: "Paddock pass" },
    text: {
      uk: "Заповни профіль: обери улюблену команду й напиши пару слів про себе.",
      en: "Fill in your profile: pick a favourite team and write a line about yourself.",
    },
    goal: 2,
    value: (s) => (s.hasTeam ? 1 : 0) + (s.hasBio ? 1 : 0),
  },
  {
    id: "first-word",
    emoji: "💬",
    tier: "bronze",
    title: { uk: "Перше слово", en: "First word" },
    text: {
      uk: "Залиш свій перший коментар під новиною.",
      en: "Leave your first comment under a story.",
    },
    goal: 1,
    value: (s) => s.comments,
  },
  {
    id: "radio-check",
    emoji: "📻",
    tier: "bronze",
    title: { uk: "Radio check", en: "Radio check" },
    text: {
      uk: "Напиши перше повідомлення в чаті — командний радіоканал відкрито.",
      en: "Post your first chat message — team radio is live.",
    },
    goal: 1,
    value: (s) => s.chatMessages,
  },
  {
    id: "voter",
    emoji: "🗳️",
    tier: "bronze",
    title: { uk: "Голос із трибун", en: "Voice from the stands" },
    text: {
      uk: "Проголосуй у трьох опитуваннях.",
      en: "Vote in three polls.",
    },
    goal: 3,
    value: (s) => s.votes,
  },
  {
    id: "commentator",
    emoji: "🎙️",
    tier: "silver",
    title: { uk: "Коментатор", en: "Commentator" },
    text: {
      uk: "Десять коментарів під новинами — тебе вже впізнають.",
      en: "Ten comments under the news — people know your name now.",
    },
    goal: 10,
    value: (s) => s.comments,
  },
  {
    id: "pit-wall",
    emoji: "🎧",
    tier: "silver",
    title: { uk: "Голос на піт-волі", en: "Voice on the pit wall" },
    text: {
      uk: "Пʼятдесят повідомлень у чаті.",
      en: "Fifty chat messages.",
    },
    goal: 50,
    value: (s) => s.chatMessages,
  },
  {
    id: "generous",
    emoji: "❤️",
    tier: "silver",
    title: { uk: "Щедрий на серця", en: "Generous heart" },
    text: {
      uk: "Постав двадцять лайків чужим коментарям.",
      en: "Give twenty likes to other people's comments.",
    },
    goal: 20,
    value: (s) => s.likesGiven,
  },
  {
    id: "topic-starter",
    emoji: "🧵",
    tier: "silver",
    title: { uk: "Своя тема", en: "Topic starter" },
    text: {
      uk: "Створи тему для чату, до якої приєднаються інші.",
      en: "Create a chat topic for other people to join.",
    },
    goal: 1,
    value: (s) => s.topics,
  },
  {
    id: "regular",
    emoji: "📅",
    tier: "silver",
    title: { uk: "Постійний глядач", en: "Season regular" },
    text: {
      uk: "Тридцять днів разом із сайтом.",
      en: "Thirty days with the site.",
    },
    goal: 30,
    value: (s) => s.daysHere,
  },
  {
    id: "fan-favourite",
    emoji: "🏆",
    tier: "gold",
    title: { uk: "Улюбленець падока", en: "Paddock favourite" },
    text: {
      uk: "Збери двадцять пʼять лайків на своїх коментарях.",
      en: "Collect twenty five likes on your own comments.",
    },
    goal: 25,
    value: (s) => s.likesReceived,
  },
  {
    id: "veteran",
    emoji: "🥇",
    tier: "gold",
    title: { uk: "Ветеран трибун", en: "Grandstand veteran" },
    text: {
      uk: "Сто коментарів і повідомлень разом.",
      en: "A hundred comments and messages combined.",
    },
    goal: 100,
    value: (s) => s.comments + s.chatMessages,
  },
  {
    id: "full-house",
    emoji: "🏁",
    tier: "gold",
    title: { uk: "Повний бокс", en: "Full garage" },
    text: {
      uk: "Прояви себе всюди: коментарі, чат, лайки й голосування.",
      en: "Show up everywhere: comments, chat, likes and votes.",
    },
    goal: 4,
    value: (s) =>
      (s.comments > 0 ? 1 : 0) +
      (s.chatMessages > 0 ? 1 : 0) +
      (s.likesGiven > 0 ? 1 : 0) +
      (s.votes > 0 ? 1 : 0),
  },
];

export const TIER_POINTS: Record<AchievementTier, number> = {
  bronze: 10,
  silver: 25,
  gold: 50,
};

export type AchievementProgress = {
  achievement: Achievement;
  value: number;
  done: boolean;
  percent: number;
};

export function achievementProgress(stats: FanStats): AchievementProgress[] {
  return ACHIEVEMENTS.map((achievement) => {
    const value = Math.max(achievement.value(stats), 0);
    const done = value >= achievement.goal;
    return {
      achievement,
      value: Math.min(value, achievement.goal),
      done,
      percent: Math.min(Math.round((value / achievement.goal) * 100), 100),
    };
  });
}

export function fanScore(rows: AchievementProgress[]): number {
  return rows
    .filter((row) => row.done)
    .reduce((sum, row) => sum + TIER_POINTS[row.achievement.tier], 0);
}

export type FanLevel = {
  id: string;
  from: number;
  title: Localized;
};

export const FAN_LEVELS: FanLevel[] = [
  { id: "rookie", from: 0, title: { uk: "Новачок", en: "Rookie" } },
  { id: "reserve", from: 30, title: { uk: "Резервіст", en: "Reserve driver" } },
  { id: "racer", from: 80, title: { uk: "Гонщик", en: "Race driver" } },
  { id: "podium", from: 150, title: { uk: "Подіум", en: "Podium finisher" } },
  { id: "champion", from: 250, title: { uk: "Чемпіон", en: "Champion" } },
];

export function fanLevel(score: number): FanLevel {
  return (
    [...FAN_LEVELS].reverse().find((level) => score >= level.from) ??
    FAN_LEVELS[0]
  );
}

export function nextLevel(score: number): FanLevel | undefined {
  return FAN_LEVELS.find((level) => level.from > score);
}
