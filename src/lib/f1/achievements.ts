import { ROUNDS_TOTAL } from "./data";
import type { Localized } from "./types";

/**
 * Досягнення рахуються з реальної активності в базі, окремої таблиці немає:
 * що людина зробила — те й видно, підкрутити лічильник неможливо.
 * Виняток — відвідані сторінки етапів: їх нікуди писати без окремої таблиці,
 * тому вони живуть у localStorage і рахуються в межах одного браузера.
 */
export type FanStats = {
  comments: number;
  chatMessages: number;
  likesGiven: number;
  likesReceived: number;
  votes: number;
  topics: number;
  daysHere: number;
  predictions: number;
  predictionsCorrect: number;
  raceRooms: number;
  racesVisited: number;
  hasTeam: boolean;
  hasBio: boolean;
  hasDriver: boolean;
};

export const EMPTY_STATS: FanStats = {
  comments: 0,
  chatMessages: 0,
  likesGiven: 0,
  likesReceived: 0,
  votes: 0,
  topics: 0,
  daysHere: 0,
  predictions: 0,
  predictionsCorrect: 0,
  raceRooms: 0,
  racesVisited: 0,
  hasTeam: false,
  hasBio: false,
  hasDriver: false,
};

export type AchievementTier = "bronze" | "silver" | "gold" | "platinum";

export type Achievement = {
  id: string;
  emoji: string;
  tier: AchievementTier;
  title: Localized;
  text: Localized;
  goal: number;
  value: (stats: FanStats) => number;
};

const areas = (s: FanStats): number =>
  (s.comments > 0 ? 1 : 0) +
  (s.chatMessages > 0 ? 1 : 0) +
  (s.likesGiven > 0 ? 1 : 0) +
  (s.votes > 0 ? 1 : 0) +
  (s.predictions > 0 ? 1 : 0) +
  (s.topics > 0 ? 1 : 0);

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
    id: "my-driver",
    emoji: "🧑‍🚀",
    tier: "bronze",
    title: { uk: "Свій пілот", en: "My driver" },
    text: {
      uk: "Обери улюбленого пілота — за когось же ти вболіваєш.",
      en: "Pick a favourite driver — you are rooting for someone.",
    },
    goal: 1,
    value: (s) => (s.hasDriver ? 1 : 0),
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
    id: "first-call",
    emoji: "🔮",
    tier: "bronze",
    title: { uk: "Перший прогноз", en: "First call" },
    text: {
      uk: "Назви переможця будь-якого Гран-прі до старту.",
      en: "Name the winner of any Grand Prix before the lights go out.",
    },
    goal: 1,
    value: (s) => s.predictions,
  },
  {
    id: "track-walk",
    emoji: "🚶",
    tier: "bronze",
    title: { uk: "Прогулянка трасою", en: "Track walk" },
    text: {
      uk: "Відкрий сторінки трьох різних етапів сезону.",
      en: "Open the pages of three different rounds.",
    },
    goal: 3,
    value: (s) => s.racesVisited,
  },
  {
    id: "race-radio",
    emoji: "🎤",
    tier: "bronze",
    title: { uk: "Радіо вікенду", en: "Weekend radio" },
    text: {
      uk: "Напиши в чаті будь-якого Гран-прі, а не лише в загальних темах.",
      en: "Post in the chat of any Grand Prix, not just the general topics.",
    },
    goal: 1,
    value: (s) => s.raceRooms,
  },
  {
    id: "paddock-club",
    emoji: "🎟️",
    tier: "bronze",
    title: { uk: "Клуб падока", en: "Paddock club" },
    text: {
      uk: "Пʼять днів разом із сайтом.",
      en: "Five days with the site.",
    },
    goal: 5,
    value: (s) => s.daysHere,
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
    id: "forecaster",
    emoji: "📊",
    tier: "silver",
    title: { uk: "Синоптик падока", en: "Paddock forecaster" },
    text: {
      uk: "Зроби прогнози на десять різних Гран-прі.",
      en: "Call the winner of ten different Grands Prix.",
    },
    goal: 10,
    value: (s) => s.predictions,
  },
  {
    id: "oracle",
    emoji: "🔭",
    tier: "silver",
    title: { uk: "Оракул", en: "Oracle" },
    text: {
      uk: "Вгадай переможця пʼяти Гран-прі.",
      en: "Correctly call the winner of five Grands Prix.",
    },
    goal: 5,
    value: (s) => s.predictionsCorrect,
  },
  {
    id: "paddock-tour",
    emoji: "🗺️",
    tier: "silver",
    title: { uk: "Тур паддоком", en: "Paddock tour" },
    text: {
      uk: "Відкрий сторінки десяти етапів сезону.",
      en: "Open the pages of ten rounds of the season.",
    },
    goal: 10,
    value: (s) => s.racesVisited,
  },
  {
    id: "pit-crew",
    emoji: "🔧",
    tier: "silver",
    title: { uk: "Піт-крю", en: "Pit crew" },
    text: {
      uk: "Відпрацюй у чатах пʼяти різних Гран-прі.",
      en: "Work the chat of five different Grands Prix.",
    },
    goal: 5,
    value: (s) => s.raceRooms,
  },
  {
    id: "all-rounder",
    emoji: "🧰",
    tier: "silver",
    title: { uk: "Універсал", en: "All-rounder" },
    text: {
      uk: "Спробуй усе: коментарі, чат, лайки, голосування, прогноз і своя тема.",
      en: "Try everything: comments, chat, likes, votes, a prediction and your own topic.",
    },
    goal: 6,
    value: areas,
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
    id: "pit-lane-legend",
    emoji: "🏎️",
    tier: "gold",
    title: { uk: "Голос піт-лейну", en: "Pit lane voice" },
    text: {
      uk: "Триста повідомлень у чаті. Тебе чути з будь-якого боксу.",
      en: "Three hundred chat messages. They hear you from every garage.",
    },
    goal: 300,
    value: (s) => s.chatMessages,
  },
  {
    id: "crystal-ball",
    emoji: "🔮",
    tier: "gold",
    title: { uk: "Кришталева куля", en: "Crystal ball" },
    text: {
      uk: "Пʼятнадцять вгаданих переможців. Це вже не везіння.",
      en: "Fifteen winners called right. That is no longer luck.",
    },
    goal: 15,
    value: (s) => s.predictionsCorrect,
  },
  {
    id: "grand-tour",
    emoji: "🌍",
    tier: "gold",
    title: { uk: "Гран-тур", en: "Grand tour" },
    text: {
      uk: "Відкрий сторінку кожного етапу сезону — усі до одного.",
      en: "Open the page of every round of the season — all of them.",
    },
    goal: ROUNDS_TOTAL,
    value: (s) => s.racesVisited,
  },
  {
    id: "season-ticket",
    emoji: "🎫",
    tier: "gold",
    title: { uk: "Абонемент на сезон", en: "Season ticket" },
    text: {
      uk: "Сто вісімдесят днів разом. Ти пережив тут міжсезоння.",
      en: "A hundred and eighty days here. You survived the winter break.",
    },
    goal: 180,
    value: (s) => s.daysHere,
  },
  {
    id: "full-house",
    emoji: "🏁",
    tier: "gold",
    title: { uk: "Повний бокс", en: "Full garage" },
    text: {
      uk: "Усі шість напрямів, чат Гран-прі й обраний пілот — жодної пустої графи.",
      en: "All six areas, a Grand Prix chat and a driver picked — no empty boxes left.",
    },
    goal: 8,
    value: (s) => areas(s) + (s.raceRooms > 0 ? 1 : 0) + (s.hasDriver ? 1 : 0),
  },
  {
    id: "hall-of-fame",
    emoji: "👑",
    tier: "platinum",
    title: { uk: "Зал слави", en: "Hall of fame" },
    text: {
      uk: "Пʼятсот коментарів і повідомлень. Сайт без тебе вже не той.",
      en: "Five hundred comments and messages. The site would not be the same without you.",
    },
    goal: 500,
    value: (s) => s.comments + s.chatMessages,
  },
  {
    id: "perfect-weekend",
    emoji: "💠",
    tier: "platinum",
    title: { uk: "Ідеальний вікенд", en: "Perfect weekend" },
    text: {
      uk: "Двадцять пʼять вгаданих переможців за кар'єру вболівальника.",
      en: "Twenty five winners called right over your fan career.",
    },
    goal: 25,
    value: (s) => s.predictionsCorrect,
  },
  {
    id: "diamond",
    emoji: "💎",
    tier: "platinum",
    title: { uk: "Діамант падока", en: "Paddock diamond" },
    text: {
      uk: "Сто лайків на твоїх коментарях. Тебе читають.",
      en: "A hundred likes on your comments. People read you.",
    },
    goal: 100,
    value: (s) => s.likesReceived,
  },
];

export const TIER_POINTS: Record<AchievementTier, number> = {
  bronze: 20,
  silver: 50,
  gold: 100,
  platinum: 200,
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

export const MAX_SCORE = ACHIEVEMENTS.reduce(
  (sum, achievement) => sum + TIER_POINTS[achievement.tier],
  0,
);

export type FanLevel = {
  id: string;
  from: number;
  emoji: string;
  title: Localized;
  text: Localized;
};

export const FAN_LEVELS: FanLevel[] = [
  {
    id: "spectator",
    from: 0,
    emoji: "🎟️",
    title: { uk: "Глядач із трибун", en: "Grandstand spectator" },
    text: {
      uk: "Ти щойно пройшов через турнікет. Далі — цікавіше.",
      en: "You have just come through the turnstile. It gets better from here.",
    },
  },
  {
    id: "marshal",
    from: 60,
    emoji: "🚩",
    title: { uk: "Маршал", en: "Track marshal" },
    text: {
      uk: "Стоїш біля траси й уже розумієш, коли махати жовтим.",
      en: "You stand trackside and already know when to wave yellow.",
    },
  },
  {
    id: "mechanic",
    from: 140,
    emoji: "🔧",
    title: { uk: "Механік", en: "Mechanic" },
    text: {
      uk: "Руки в мастилі: коментарі, чат, голосування — усе твоє.",
      en: "Hands dirty: comments, chat, votes — all yours.",
    },
  },
  {
    id: "engineer",
    from: 240,
    emoji: "🎧",
    title: { uk: "Гоночний інженер", en: "Race engineer" },
    text: {
      uk: "Тобі вже дають радіо. Прогнози звучать переконливо.",
      en: "They hand you the radio now. Your calls sound convincing.",
    },
  },
  {
    id: "reserve",
    from: 360,
    emoji: "🪖",
    title: { uk: "Резервіст", en: "Reserve driver" },
    text: {
      uk: "Сидиш у боксі в комбінезоні й чекаєш свого шансу.",
      en: "Sitting in the garage in your race suit, waiting for the call.",
    },
  },
  {
    id: "racer",
    from: 500,
    emoji: "🏎️",
    title: { uk: "Пілот", en: "Race driver" },
    text: {
      uk: "Місце в решітці твоє. Тепер питання лише в результаті.",
      en: "The grid slot is yours. Now it is only about results.",
    },
  },
  {
    id: "podium",
    from: 660,
    emoji: "🥉",
    title: { uk: "Подіум", en: "Podium finisher" },
    text: {
      uk: "Шампанське й три сходинки. Тебе вже показують у повторах.",
      en: "Champagne and three steps. You make the replays now.",
    },
  },
  {
    id: "winner",
    from: 840,
    emoji: "🏆",
    title: { uk: "Переможець Гран-прі", en: "Grand Prix winner" },
    text: {
      uk: "Найвища сходинка й гімн. Одного разу — це вже назавжди.",
      en: "Top step and the anthem. Once is forever.",
    },
  },
  {
    id: "champion",
    from: 1040,
    emoji: "👑",
    title: { uk: "Чемпіон світу", en: "World champion" },
    text: {
      uk: "Номер один на боліді. Сезон закрито достроково.",
      en: "Number one on the car. The season closed early.",
    },
  },
  {
    id: "legend",
    from: 1300,
    emoji: "💎",
    title: { uk: "Легенда падока", en: "Paddock legend" },
    text: {
      uk: "Про тебе розповідають новачкам. Вище вже нікуди.",
      en: "They tell the rookies about you. There is nothing above this.",
    },
  },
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

export function levelPercent(score: number): number {
  const current = fanLevel(score);
  const upcoming = nextLevel(score);
  if (!upcoming) return 100;
  const span = upcoming.from - current.from;
  if (span <= 0) return 100;
  return Math.min(Math.round(((score - current.from) / span) * 100), 100);
}
