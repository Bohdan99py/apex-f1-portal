"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, ROUNDS_DONE, SEASON, TEAMS } from "@/lib/f1/data";
import { driverStats } from "@/lib/f1/standings";
import { type Localized, loc } from "@/lib/f1/types";
import { cn } from "@/lib/utils";

type Question = {
  id: string;
  prompt: Localized;
  options: Localized[];
  answer: number;
  hint: Localized;
};

function driverName(id: string, index = 0): Localized {
  const driver = DRIVERS.find((item) => item.id === id) ?? DRIVERS[index];
  return driver.name;
}

function buildQuestions(): Question[] {
  const leader = DRIVERS[0];
  const regulars = DRIVERS.filter((driver) => !driver.reserve).length;
  const wins = driverStats(leader.id).wins;

  return [
    {
      id: "teams",
      prompt: {
        uk: `Скільки команд на стартовій решітці сезону ${SEASON}?`,
        en: `How many teams are on the ${SEASON} grid?`,
      },
      options: [
        { uk: "10", en: "10" },
        { uk: "11", en: "11" },
        { uk: "12", en: "12" },
      ],
      answer: 1,
      hint: {
        uk: `Команд ${TEAMS.length}: у ${SEASON} до решітки додалась Cadillac.`,
        en: `${TEAMS.length} teams: Cadillac joined the grid in ${SEASON}.`,
      },
    },
    {
      id: "drivers",
      prompt: {
        uk: "Скільки пілотів виходить на старт кожного етапу?",
        en: "How many drivers line up for each round?",
      },
      options: [
        { uk: "20", en: "20" },
        { uk: "22", en: "22" },
        { uk: "24", en: "24" },
      ],
      answer: 1,
      hint: {
        uk: `${regulars} пілотів — по двоє в кожній з ${TEAMS.length} команд, плюс резервісти на підміну.`,
        en: `${regulars} drivers — two in each of the ${TEAMS.length} teams, plus reserves who stand in.`,
      },
    },
    {
      id: "newteam",
      prompt: {
        uk: "Яка команда стала новачком решітки?",
        en: "Which team is the newcomer on the grid?",
      },
      options: [
        { uk: "Audi", en: "Audi" },
        { uk: "Cadillac", en: "Cadillac" },
        { uk: "Racing Bulls", en: "Racing Bulls" },
      ],
      answer: 1,
      hint: {
        uk: "Audi перейменувалась із Sauber раніше, а Cadillac — справді нова команда.",
        en: "Audi is a rebranded Sauber; Cadillac is the genuinely new entry.",
      },
    },
    {
      id: "leader",
      prompt: {
        uk: "Хто очолює особистий залік?",
        en: "Who leads the drivers' championship?",
      },
      options: [
        driverName(DRIVERS[1].id, 1),
        driverName(leader.id, 0),
        driverName(DRIVERS[3].id, 3),
      ],
      answer: 1,
      hint: {
        uk: `${loc(leader.name, "uk")} — ${leader.points} очок після ${ROUNDS_DONE} етапів.`,
        en: `${loc(leader.name, "en")} — ${leader.points} points after ${ROUNDS_DONE} rounds.`,
      },
    },
    {
      id: "wins",
      prompt: {
        uk: "Скільки гонок виграв лідер чемпіонату?",
        en: "How many races has the championship leader won?",
      },
      options: [
        { uk: "2", en: "2" },
        { uk: "3", en: "3" },
        { uk: String(wins), en: String(wins) },
      ],
      answer: 2,
      hint: {
        uk: `${wins} перемоги з ${ROUNDS_DONE} проведених етапів.`,
        en: `${wins} wins from the ${ROUNDS_DONE} rounds run so far.`,
      },
    },
    {
      id: "constructor",
      prompt: {
        uk: "Хто лідирує в Кубку конструкторів?",
        en: "Who leads the Constructors' Championship?",
      },
      options: [
        { uk: TEAMS[1].name, en: TEAMS[1].name },
        { uk: TEAMS[0].name, en: TEAMS[0].name },
        { uk: TEAMS[2].name, en: TEAMS[2].name },
      ],
      answer: 1,
      hint: {
        uk: `${TEAMS[0].name} — ${TEAMS[0].points} очок.`,
        en: `${TEAMS[0].name} — ${TEAMS[0].points} points.`,
      },
    },
    {
      id: "monaco",
      prompt: {
        uk: "На якій трасі найменше обгонів за сезон?",
        en: "Which circuit produces the fewest overtakes?",
      },
      options: [
        { uk: "Монца", en: "Monza" },
        { uk: "Монте-Карло", en: "Monte Carlo" },
        { uk: "Спа-Франкоршам", en: "Spa-Francorchamps" },
      ],
      answer: 1,
      hint: {
        uk: "Монако: вузько, стіни поруч, обганяють переважно на піт-стопах.",
        en: "Monaco: narrow, walled in — overtakes mostly happen in the pit lane.",
      },
    },
    {
      id: "sprint",
      prompt: {
        uk: "Що таке спринт у форматі вікенду?",
        en: "What is a sprint on a race weekend?",
      },
      options: [
        {
          uk: "Коротка гонка в суботу з окремими очками",
          en: "A short Saturday race with its own points",
        },
        {
          uk: "Швидке коло в кваліфікації",
          en: "A flying lap in qualifying",
        },
        {
          uk: "Тренування на м'якій гумі",
          en: "A practice session on softs",
        },
      ],
      answer: 0,
      hint: {
        uk: "Спринт коротший за гонку і дає очки лише верхівці класифікації.",
        en: "The sprint is shorter than the race and scores points only for the top finishers.",
      },
    },
  ];
}

export function F1Quiz() {
  const { lang, t } = useLang();
  const questions = useMemo(() => buildQuestions(), []);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answered = Object.keys(answers).length;
  const score = questions.filter(
    (question) => answers[question.id] === question.answer,
  ).length;
  const done = answered === questions.length;

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--f1-accent)]">
            {t("quiz.kicker")}
          </p>
          <h2 className="mt-2 text-lg font-black">{t("quiz.title")}</h2>
          <p className="mt-1 text-xs text-white/40">
            {done
              ? t("quiz.result", { score, total: questions.length })
              : t("quiz.progress", { done: answered, total: questions.length })}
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
          const picked = answers[question.id];
          const settled = picked !== undefined;
          return (
            <li
              key={question.id}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
            >
              <p className="text-sm font-bold">
                <span className="mr-2 font-mono text-white/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {loc(question.prompt, lang)}
              </p>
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
