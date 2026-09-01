"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import {
  DRIVERS,
  ROUNDS_DONE,
  ROUNDS_TOTAL,
  SEASON,
  TEAMS,
} from "@/lib/f1/data";
import { driverStats } from "@/lib/f1/standings";
import { type Localized, loc } from "@/lib/f1/types";
import { cn } from "@/lib/utils";

type Level = "easy" | "medium" | "hard";

type Question = {
  id: string;
  level: Level;
  prompt: Localized;
  options: Localized[];
  answer: number;
  hint: Localized;
};

function plain(value: string): Localized {
  return { uk: value, en: value };
}

function buildQuestions(): Question[] {
  const leader = DRIVERS[0];
  const second = DRIVERS[1];
  const third = DRIVERS[2];
  const fourth = DRIVERS[3];
  const regulars = DRIVERS.filter((driver) => !driver.reserve).length;
  const wins = driverStats(leader.id).wins;
  const gap = leader.points - second.points;

  return [
    {
      id: "teams",
      level: "easy",
      prompt: {
        uk: `Скільки команд на стартовій решітці сезону ${SEASON}?`,
        en: `How many teams are on the ${SEASON} grid?`,
      },
      options: [plain("9"), plain("10"), plain("11"), plain("12")],
      answer: 2,
      hint: {
        uk: `Команд ${TEAMS.length}: у ${SEASON} до решітки додалась Cadillac.`,
        en: `${TEAMS.length} teams: Cadillac joined the grid in ${SEASON}.`,
      },
    },
    {
      id: "drivers",
      level: "easy",
      prompt: {
        uk: "Скільки пілотів виходить на старт кожного етапу?",
        en: "How many drivers line up for each round?",
      },
      options: [plain("18"), plain("20"), plain("22"), plain("24")],
      answer: 2,
      hint: {
        uk: `${regulars} пілотів — по двоє в кожній з ${TEAMS.length} команд, плюс резервісти на підміну.`,
        en: `${regulars} drivers — two in each of the ${TEAMS.length} teams, plus reserves who stand in.`,
      },
    },
    {
      id: "newteam",
      level: "easy",
      prompt: {
        uk: "Яка команда стала новачком решітки?",
        en: "Which team is the newcomer on the grid?",
      },
      options: [
        plain("Audi"),
        plain("Cadillac"),
        plain("Racing Bulls"),
        plain("Haas"),
      ],
      answer: 1,
      hint: {
        uk: "Audi перейменувалась із Sauber, Racing Bulls — колишня AlphaTauri, а Cadillac справді нова команда.",
        en: "Audi is a rebranded Sauber, Racing Bulls is the former AlphaTauri; Cadillac is the genuinely new entry.",
      },
    },
    {
      id: "winpoints",
      level: "easy",
      prompt: {
        uk: "Скільки очок дає перемога в гонці?",
        en: "How many points does a race win score?",
      },
      options: [plain("18"), plain("25"), plain("26"), plain("30")],
      answer: 1,
      hint: {
        uk: "Класична сітка 25-18-15-12-10-8-6-4-2-1: очки отримують перші десять.",
        en: "The 25-18-15-12-10-8-6-4-2-1 scale: the top ten score.",
      },
    },
    {
      id: "leader",
      level: "medium",
      prompt: {
        uk: "Хто очолює особистий залік?",
        en: "Who leads the drivers' championship?",
      },
      options: [second.name, leader.name, third.name, fourth.name],
      answer: 1,
      hint: {
        uk: `${loc(leader.name, "uk")} — ${leader.points} очок після ${ROUNDS_DONE} етапів.`,
        en: `${loc(leader.name, "en")} — ${leader.points} points after ${ROUNDS_DONE} rounds.`,
      },
    },
    {
      id: "constructors-leader",
      level: "medium",
      prompt: {
        uk: "Хто лідирує в Кубку конструкторів?",
        en: "Who leads the Constructors' Championship?",
      },
      options: [
        plain(TEAMS[1].name),
        plain(TEAMS[2].name),
        plain(TEAMS[0].name),
        plain(TEAMS[3].name),
      ],
      answer: 2,
      hint: {
        uk: `${TEAMS[0].name} — ${TEAMS[0].points} очок.`,
        en: `${TEAMS[0].name} — ${TEAMS[0].points} points.`,
      },
    },
    {
      id: "rounds",
      level: "medium",
      prompt: {
        uk: `Скільки етапів у календарі сезону ${SEASON}?`,
        en: `How many rounds are in the ${SEASON} calendar?`,
      },
      options: [
        plain(String(ROUNDS_TOTAL - 3)),
        plain(String(ROUNDS_TOTAL - 1)),
        plain(String(ROUNDS_TOTAL)),
        plain(String(ROUNDS_TOTAL + 2)),
      ],
      answer: 2,
      hint: {
        uk: `${ROUNDS_TOTAL} етапів, з них ${ROUNDS_DONE} вже проведено.`,
        en: `${ROUNDS_TOTAL} rounds, ${ROUNDS_DONE} of them already run.`,
      },
    },
    {
      id: "sprint",
      level: "medium",
      prompt: {
        uk: "Що таке спринт у форматі вікенду?",
        en: "What is a sprint on a race weekend?",
      },
      options: [
        {
          uk: "Швидке коло в кваліфікації",
          en: "A flying lap in qualifying",
        },
        {
          uk: "Коротка гонка в суботу з окремими очками",
          en: "A short Saturday race with its own points",
        },
        {
          uk: "Тренування на мʼякій гумі",
          en: "A practice session on softs",
        },
        {
          uk: "Прогрівальне коло перед стартом",
          en: "The formation lap before the start",
        },
      ],
      answer: 1,
      hint: {
        uk: "Спринт коротший за гонку і дає очки лише верхівці класифікації.",
        en: "The sprint is shorter than the race and scores points only for the top finishers.",
      },
    },
    {
      id: "drs",
      level: "medium",
      prompt: {
        uk: "Що робить DRS?",
        en: "What does DRS actually do?",
      },
      options: [
        {
          uk: "Відкриває заслінку заднього антикрила й зменшує опір",
          en: "Opens a flap in the rear wing and cuts drag",
        },
        {
          uk: "Додає потужності електромотору на коло",
          en: "Adds electric power for one lap",
        },
        {
          uk: "Підігріває шини перед атакою",
          en: "Heats the tyres before an attack",
        },
        {
          uk: "Знижує кліренс на прямій",
          en: "Lowers the ride height on the straight",
        },
      ],
      answer: 0,
      hint: {
        uk: "Менше притискної сили — вища швидкість на прямій. Вмикається в зонах DRS, коли відрив менший за секунду.",
        en: "Less downforce means more straight-line speed. Available in DRS zones when you are within a second.",
      },
    },
    {
      id: "parcferme",
      level: "medium",
      prompt: {
        uk: "Що означає режим parc fermé?",
        en: "What does parc fermé mean?",
      },
      options: [
        {
          uk: "Зона для глядачів біля піт-лейну",
          en: "A spectator zone next to the pit lane",
        },
        {
          uk: "Заборона змінювати налаштування боліда від кваліфікації до фінішу",
          en: "A freeze on car setup from qualifying to the flag",
        },
        {
          uk: "Штрафна зона для порушників у боксах",
          en: "A penalty area for pit-lane offenders",
        },
        {
          uk: "Обовʼязкове зважування болідів після гонки",
          en: "The mandatory post-race weighing",
        },
      ],
      answer: 1,
      hint: {
        uk: "Порушив parc fermé — стартуєш із піт-лейну. Тому команди обирають налаштування ще до кваліфікації.",
        en: "Break parc fermé and you start from the pit lane, so teams commit to a setup before qualifying.",
      },
    },
    {
      id: "fastestlap",
      level: "hard",
      prompt: {
        uk: "Скільки очок дає найшвидше коло в гонці зараз?",
        en: "How many points does the fastest lap score now?",
      },
      options: [plain("0"), plain("1"), plain("2"), plain("3")],
      answer: 0,
      hint: {
        uk: "Бонусне очко за найшвидше коло скасували з 2025 року — воно надто часто діставалось пілоту поза очковою зоною.",
        en: "The bonus point was scrapped for 2025 — too often it went to a driver outside the points.",
      },
    },
    {
      id: "mguh",
      level: "hard",
      prompt: {
        uk: `Який елемент силової установки прибрали регламентом ${SEASON}?`,
        en: `Which part of the power unit did the ${SEASON} rules remove?`,
      },
      options: [
        plain("MGU-K"),
        plain("MGU-H"),
        plain("Турбіну"),
        plain("Батарею"),
      ],
      answer: 1,
      hint: {
        uk: "MGU-H був найскладнішим і найдорожчим вузлом; без нього в Ф1 зайшли Audi й Cadillac.",
        en: "The MGU-H was the most complex and expensive part; dropping it is what brought Audi and Cadillac in.",
      },
    },
    {
      id: "electric",
      level: "hard",
      prompt: {
        uk: `Яку приблизно частку потужності дає електрика за регламентом ${SEASON}?`,
        en: `Roughly what share of the power is electric under the ${SEASON} rules?`,
      },
      options: [plain("15%"), plain("30%"), plain("50%"), plain("80%")],
      answer: 2,
      hint: {
        uk: "Приблизно 50 на 50: близько 400 кВт від ДВЗ і близько 350 кВт від електромотора.",
        en: "Close to a 50/50 split: about 400 kW from the engine and about 350 kW from the electric motor.",
      },
    },
    {
      id: "fuel",
      level: "hard",
      prompt: {
        uk: `На якому пальному їдуть боліди ${SEASON}?`,
        en: `What fuel do the ${SEASON} cars run on?`,
      },
      options: [
        { uk: "Звичайний бензин", en: "Regular petrol" },
        {
          uk: "100% стале синтетичне пальне",
          en: "100% sustainable synthetic fuel",
        },
        { uk: "Чистий водень", en: "Pure hydrogen" },
        { uk: "Біодизель", en: "Biodiesel" },
      ],
      answer: 1,
      hint: {
        uk: "Пальне синтезують із біомаси або вловленого CO₂ — двигун лишається ДВЗ, але вуглецевий слід близький до нуля.",
        en: "It is synthesised from biomass or captured CO₂ — still an internal combustion engine, but near-zero carbon.",
      },
    },
    {
      id: "titles",
      level: "hard",
      prompt: {
        uk: "Який рекорд за кількістю чемпіонських титулів пілота?",
        en: "What is the record number of drivers' titles?",
      },
      options: [plain("5"), plain("6"), plain("7"), plain("9")],
      answer: 2,
      hint: {
        uk: "Сім титулів мають двоє: Міхаель Шумахер (1994-2004) і Льюїс Гамільтон (2008-2020).",
        en: "Two men have seven: Michael Schumacher (1994-2004) and Lewis Hamilton (2008-2020).",
      },
    },
    {
      id: "constructortitles",
      level: "hard",
      prompt: {
        uk: "У кого найбільше Кубків конструкторів в історії?",
        en: "Which team has the most Constructors' titles?",
      },
      options: [
        plain("McLaren"),
        plain("Williams"),
        plain("Mercedes"),
        plain("Ferrari"),
      ],
      answer: 3,
      hint: {
        uk: "Ferrari — 16 Кубків конструкторів, і це єдина команда, що стартувала в усіх сезонах з 1950 року.",
        en: "Ferrari with 16, and it is the only team to have entered every season since 1950.",
      },
    },
    {
      id: "longest",
      level: "hard",
      prompt: {
        uk: "Яка траса календаря найдовша за коло?",
        en: "Which circuit on the calendar has the longest lap?",
      },
      options: [
        plain("Monza"),
        plain("Spa-Francorchamps"),
        plain("Jeddah"),
        plain("Silverstone"),
      ],
      answer: 1,
      hint: {
        uk: "Спа — близько 7 км: майже вдвічі довше за середню трасу, з підйомом О-Руж на початку кола.",
        en: "Spa is about 7 km — nearly twice the average, with Eau Rouge early in the lap.",
      },
    },
    {
      id: "wins",
      level: "hard",
      prompt: {
        uk: "Скільки гонок виграв лідер чемпіонату цього сезону?",
        en: "How many races has this season's championship leader won?",
      },
      options: [
        plain(String(wins + 1)),
        plain(String(wins + 2)),
        plain(String(wins)),
        plain(String(wins === 0 ? wins + 4 : wins - 1)),
      ],
      answer: 2,
      hint: {
        uk: `${wins} перемог із ${ROUNDS_DONE} проведених етапів, відрив від другого місця — ${gap} очок.`,
        en: `${wins} wins from the ${ROUNDS_DONE} rounds run, ${gap} points clear of second.`,
      },
    },
  ];
}

/**
 * Відповіді лежать у звичайному об'єкті, тому читати їх можна лише через
 * hasOwn: питання з id "constructor" підхоплювало Object.prototype.constructor
 * і показувалось уже відповіданим ще до першого кліку.
 */
function pickedOf(
  answers: Record<string, number>,
  id: string,
): number | undefined {
  return Object.hasOwn(answers, id) ? answers[id] : undefined;
}

const LEVEL_KEY = {
  easy: "quiz.levelEasy",
  medium: "quiz.levelMedium",
  hard: "quiz.levelHard",
} as const;

const LEVEL_STYLE: Record<Level, string> = {
  easy: "border-emerald-400/40 text-emerald-300/80",
  medium: "border-amber-400/40 text-amber-300/80",
  hard: "border-[var(--f1-red)]/50 text-[var(--f1-red)]",
};

export function F1Quiz() {
  const { lang, t } = useLang();
  const questions = useMemo(() => buildQuestions(), []);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answered = Object.keys(answers).length;
  const score = questions.filter(
    (question) => pickedOf(answers, question.id) === question.answer,
  ).length;
  const done = answered === questions.length;

  const streak = questions.reduce(
    (state, question) => {
      const picked = pickedOf(answers, question.id);
      if (picked === undefined) return state;
      const current = picked === question.answer ? state.current + 1 : 0;
      return { current, best: Math.max(state.best, current) };
    },
    { current: 0, best: 0 },
  ).best;

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--f1-accent)]">
            {t("quiz.kicker")}
          </p>
          <h2 className="mt-2 text-lg font-black">{t("quiz.title")}</h2>
          <p className="mt-1 text-xs text-white/40">
            {done
              ? t("quiz.result", { score, total: questions.length })
              : t("quiz.progress", { done: answered, total: questions.length })}
            {streak > 1 ? ` · ${t("quiz.streak", { value: streak })}` : ""}
          </p>
          <p className="mt-2 max-w-md text-[11px] leading-relaxed text-white/30">
            {t("quiz.hint")}
          </p>
        </div>
        {answered > 0 ? (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/60 transition-colors hover:border-[var(--f1-red)] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t("quiz.restart")}
          </button>
        ) : null}
      </header>

      <ol className="space-y-3">
        {questions.map((question, index) => {
          const picked = pickedOf(answers, question.id);
          const settled = picked !== undefined;
          return (
            <li
              key={question.id}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-bold">
                  <span className="mr-2 font-mono text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {loc(question.prompt, lang)}
                </p>
                <span
                  className={cn(
                    "shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
                    LEVEL_STYLE[question.level],
                  )}
                >
                  {t(LEVEL_KEY[question.level])}
                </span>
              </div>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const isAnswer = optionIndex === question.answer;
                  const isPicked = picked === optionIndex;
                  return (
                    <button
                      key={loc(option, "en")}
                      type="button"
                      disabled={settled}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [question.id]: optionIndex,
                        }))
                      }
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all duration-300",
                        !settled &&
                          "border-white/10 bg-white/[0.02] hover:border-white/30",
                        settled &&
                          isAnswer &&
                          "border-emerald-400/60 bg-emerald-400/10",
                        settled &&
                          isPicked &&
                          !isAnswer &&
                          "border-red-400/60 bg-red-400/10",
                        settled &&
                          !isAnswer &&
                          !isPicked &&
                          "border-white/8 opacity-50",
                      )}
                    >
                      <span>{loc(option, lang)}</span>
                      {settled && isAnswer ? (
                        <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : null}
                      {settled && isPicked && !isAnswer ? (
                        <X className="h-4 w-4 shrink-0 text-red-400" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
              {settled ? (
                <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-white/50">
                  {loc(question.hint, lang)}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
