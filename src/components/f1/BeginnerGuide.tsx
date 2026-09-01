"use client";

import { ArrowRight, BookOpen, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import { GUIDE_CHAPTERS } from "@/lib/f1/beginner";
import { GLOSSARY } from "@/lib/f1/glossary";
import { loc } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "apxf1_guide_done";

export function BeginnerGuide() {
  const { lang, t } = useLang();
  const [active, setActive] = useState(GUIDE_CHAPTERS[0].id);
  const [done, setDone] = useState<string[]>([]);

  // Пройдені глави лишаються в браузері: людина читає курс не за один раз.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw) as string[]);
    } catch {
      // приватний режим або заблоковане сховище — просто без позначок
    }
  }, []);

  const remember = (next: string[]) => {
    setDone(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // те саме: без позначок, але курс працює
    }
  };

  const chapter =
    GUIDE_CHAPTERS.find((item) => item.id === active) ?? GUIDE_CHAPTERS[0];
  const index = GUIDE_CHAPTERS.indexOf(chapter);
  const next = GUIDE_CHAPTERS[index + 1];
  const isDone = done.includes(chapter.id);

  const complete = () => {
    if (!isDone) remember([...done, chapter.id]);
    if (next) {
      setActive(next.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const terms = chapter.terms
    .map((id) => GLOSSARY.find((term) => term.id === id))
    .filter((term): term is (typeof GLOSSARY)[number] => Boolean(term));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,16rem)_1fr] lg:items-start">
      <aside className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-white/25">
            {t("start.chapters")}
          </p>
          <span className="font-mono text-[11px] text-white/30">
            {done.length}/{GUIDE_CHAPTERS.length}
          </span>
        </div>

        <div className="mb-4 h-1 overflow-hidden rounded-full bg-white/10">
          <span
            className="block h-full rounded-full bg-gradient-to-r from-[var(--f1-red)] to-[var(--f1-accent)] transition-all duration-700"
            style={{
              width: `${Math.round((done.length / GUIDE_CHAPTERS.length) * 100)}%`,
            }}
          />
        </div>

        <ol className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0">
          {GUIDE_CHAPTERS.map((item, position) => {
            const selected = item.id === chapter.id;
            const read = done.includes(item.id);
            return (
              <li key={item.id} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors",
                    selected
                      ? "border-[var(--f1-red)]/60 bg-[var(--f1-red)]/10 text-white"
                      : "border-white/10 text-white/60 hover:border-white/25 hover:text-white",
                  )}
                >
                  <span className="text-base leading-none">{item.emoji}</span>
                  <span className="min-w-0 flex-1 truncate font-semibold">
                    {loc(item.title, lang)}
                  </span>
                  {read ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  ) : (
                    <span className="shrink-0 font-mono text-[11px] text-white/25">
                      {position + 1}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </aside>

      <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--f1-accent)]">
          {t("start.chapterOf", {
            index: index + 1,
            total: GUIDE_CHAPTERS.length,
          })}
        </p>
        <h2 className="mt-2 flex items-center gap-2.5 text-xl font-black sm:gap-3 sm:text-3xl">
          <span>{chapter.emoji}</span>
          {loc(chapter.title, lang)}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-white/60">
          {loc(chapter.lead, lang)}
        </p>

        <div className="mt-7 space-y-6">
          {chapter.blocks.map((block) => (
            <section key={loc(block.title, "en")}>
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white/80">
                {loc(block.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {loc(block.text, lang)}
              </p>
              {block.bullets ? (
                <ul className="mt-3 space-y-2">
                  {block.bullets.map((bullet) => (
                    <li
                      key={loc(bullet, "en")}
                      className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm leading-relaxed text-white/60"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--f1-red)]" />
                      {loc(bullet, lang)}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {terms.length ? (
          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
            <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              <BookOpen className="h-3.5 w-3.5 text-[var(--f1-accent)]" />
              {t("start.terms")}
            </h3>
            <ul className="mt-3 space-y-2">
              {terms.map((term) => (
                <li key={term.id} className="text-sm leading-relaxed">
                  <span className="font-semibold text-white/85">
                    {loc(term.term, lang)}
                  </span>
                  <span className="text-white/45">
                    {" "}
                    — {loc(term.short, lang)}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href={localePath(lang, "/wiki")}
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-white"
            >
              {t("start.toGlossary")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={complete}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--f1-red)] px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-105"
          >
            {next ? t("start.next") : t("start.finish")}
            <ArrowRight className="h-4 w-4" />
          </button>
          {isDone ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              {t("start.chapterDone")}
            </span>
          ) : null}
          {!next && done.length === GUIDE_CHAPTERS.length ? (
            <Link
              href={localePath(lang, "/calendar")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              {t("start.toCalendar")}
            </Link>
          ) : null}
        </div>
      </article>
    </div>
  );
}
