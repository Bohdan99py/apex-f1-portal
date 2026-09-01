"use client";

import { Hash, Loader2, Plus, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ChatRoom } from "@/components/f1/ChatRoom";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { type RoomActivity, useChatActivity } from "@/lib/f1/chat-activity";
import { timeAgo } from "@/lib/f1/format";
import { type Localized, loc } from "@/lib/f1/types";
import type { Lang } from "@/lib/i18n-site/dict";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

export type Topic = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  emoji: string;
  pinned: boolean;
  createdBy: string | null;
};

/**
 * Базові теми лежать у базі одним рядком тексту, тому переклад тримаємо тут:
 * для системних slug беремо текст зі словника, для тем користувачів — з бази.
 */
const BUILT_IN_TEXT: Record<
  string,
  { title: Localized; description: Localized }
> = {
  paddock: {
    title: { uk: "Падок", en: "Paddock" },
    description: {
      uk: "Загальний чат: усе про поточний вікенд і сезон.",
      en: "The general room: anything about this weekend and the season.",
    },
  },
  "favourite-driver": {
    title: { uk: "Улюблений пілот", en: "Favourite driver" },
    description: {
      uk: "За кого вболіваєш і чому саме за нього.",
      en: "Who you support, and why it is them.",
    },
  },
  predictions: {
    title: { uk: "Прогнози на етап", en: "Race predictions" },
    description: {
      uk: "Хто виграє наступну гонку і хто зійде на першому колі.",
      en: "Who wins the next race and who retires on lap one.",
    },
  },
  "tech-2026": {
    title: { uk: "Техніка 2026", en: "2026 tech" },
    description: {
      uk: "Нові силові установки, активна аеродинаміка, стале пальне.",
      en: "New power units, active aerodynamics, sustainable fuel.",
    },
  },
  classics: {
    title: { uk: "Класика Ф1", en: "Classic F1" },
    description: {
      uk: "Легендарні гонки, старі боліди й пілоти минулого.",
      en: "Legendary races, old cars and the drivers who drove them.",
    },
  },
};

function topicTitle(topic: Topic, lang: Lang): string {
  const built = BUILT_IN_TEXT[topic.slug];
  return built ? loc(built.title, lang) : topic.title;
}

function topicDescription(topic: Topic, lang: Lang): string | null {
  const built = BUILT_IN_TEXT[topic.slug];
  return built ? loc(built.description, lang) : topic.description;
}

/**
 * Якщо 12-chat-topics.sql ще не виконано, чат не має падати:
 * показуємо ті самі базові теми, що й у seed, лише без створення своїх.
 */
const FALLBACK_TOPICS: Topic[] = [
  {
    id: "fallback-paddock",
    slug: "paddock",
    title: "Падок",
    description: "Загальний чат: усе про поточний вікенд і сезон.",
    emoji: "🏁",
    pinned: true,
    createdBy: null,
  },
  {
    id: "fallback-driver",
    slug: "favourite-driver",
    title: "Улюблений пілот",
    description: "За кого вболіваєш і чому саме за нього.",
    emoji: "🧑‍🚀",
    pinned: true,
    createdBy: null,
  },
  {
    id: "fallback-predictions",
    slug: "predictions",
    title: "Прогнози на етап",
    description: "Хто виграє наступну гонку і хто зійде на першому колі.",
    emoji: "🔮",
    pinned: true,
    createdBy: null,
  },
];

const EMOJI_CHOICES = [
  "💬",
  "🏁",
  "🔮",
  "⚙️",
  "🧑‍🚀",
  "🔥",
  "📼",
  "🍿",
  "🏆",
  "😤",
];

function slugify(value: string): string {
  const map: Record<string, string> = {
    а: "a",
    б: "b",
    в: "v",
    г: "h",
    ґ: "g",
    д: "d",
    е: "e",
    є: "ie",
    ж: "zh",
    з: "z",
    и: "y",
    і: "i",
    ї: "i",
    й: "i",
    к: "k",
    л: "l",
    м: "m",
    н: "n",
    о: "o",
    п: "p",
    р: "r",
    с: "s",
    т: "t",
    у: "u",
    ф: "f",
    х: "kh",
    ц: "ts",
    ч: "ch",
    ш: "sh",
    щ: "shch",
    ь: "",
    ю: "iu",
    я: "ia",
    ы: "y",
    э: "e",
    ъ: "",
  };
  const latin = value
    .toLowerCase()
    .split("")
    .map((char) => map[char] ?? char)
    .join("");
  return latin
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function TopicActivity({
  activity,
  lang,
}: {
  activity: RoomActivity | undefined;
  lang: Lang;
}) {
  const { t } = useLang();
  if (!activity) return null;

  return (
    <span className="mt-1 flex items-center gap-1.5 text-[10px] text-white/30">
      <span className="font-mono">
        {t("topics.messages", { count: activity.messages })}
      </span>
      {activity.today > 0 ? (
        <span className="rounded-full bg-[var(--f1-red)]/15 px-1.5 font-mono text-[var(--f1-accent)]">
          {t("topics.today", { count: activity.today })}
        </span>
      ) : null}
      {activity.lastAt ? (
        <span className="hidden min-w-0 truncate lg:inline">
          · {activity.lastAuthor ?? "—"} · {timeAgo(activity.lastAt, lang)}
        </span>
      ) : null}
    </span>
  );
}

export function ChatSection() {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, canWrite, isAdmin } = useAuth();
  const activity = useChatActivity();
  const [topics, setTopics] = useState<Topic[]>(FALLBACK_TOPICS);
  const [active, setActive] = useState("paddock");
  const [loading, setLoading] = useState(true);
  const [setupNeeded, setSetupNeeded] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [emoji, setEmoji] = useState(EMOJI_CHOICES[0]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data, error: loadError } = await supabase
      .from(TABLES.chatTopics)
      .select("id, slug, title, description, emoji, pinned, created_by")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: true })
      .limit(60);

    if (loadError) {
      setSetupNeeded(true);
      setLoading(false);
      return;
    }

    const rows = (data ?? []) as {
      id: string;
      slug: string;
      title: string;
      description: string | null;
      emoji: string | null;
      pinned: boolean;
      created_by: string | null;
    }[];

    setSetupNeeded(false);
    setTopics(
      rows.length
        ? rows.map((row) => ({
            id: row.id,
            slug: row.slug,
            title: row.title,
            description: row.description,
            emoji: row.emoji || "💬",
            pinned: row.pinned,
            createdBy: row.created_by,
          }))
        : FALLBACK_TOPICS,
    );
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!supabase) return;
    const channel = supabase
      .channel("chat-topics")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: TABLES.chatTopics },
        () => {
          void load();
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, load]);

  const current = topics.find((topic) => topic.slug === active) ?? topics[0];

  const create = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase || !user) return;
    const clean = title.trim();
    const slug = slugify(clean);
    if (clean.length < 2 || slug.length < 2) return;

    setSaving(true);
    const { error: insertError } = await supabase
      .from(TABLES.chatTopics)
      .insert({
        slug: topics.some((topic) => topic.slug === slug)
          ? `${slug}-${Date.now().toString(36).slice(-4)}`
          : slug,
        title: clean,
        description: description.trim() || null,
        emoji,
        created_by: user.id,
      });
    setSaving(false);

    if (insertError) {
      setError(`${t("topics.error")} (${insertError.message})`);
      return;
    }
    setTitle("");
    setDescription("");
    setError(null);
    setFormOpen(false);
    await load();
  };

  const remove = async (topic: Topic) => {
    if (!supabase || !user) return;
    if (!window.confirm(t("topics.deleteConfirm"))) return;
    await supabase.from(TABLES.chatTopics).delete().eq("id", topic.id);
    if (active === topic.slug) setActive("paddock");
    await load();
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,17rem)_1fr] lg:items-start">
      <aside className="rounded-2xl border border-white/10 bg-white/[0.02] p-3 lg:p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
            <Hash className="h-3.5 w-3.5 text-[var(--f1-red)]" />
            {t("topics.title")}
          </h2>
          <span className="font-mono text-[11px] text-white/25">
            {topics.length}
          </span>
        </div>
        <p className="mt-2 hidden text-[11px] leading-relaxed text-white/30 lg:block">
          {t("topics.lead")}
        </p>

        {loading ? (
          <p className="mt-4 flex items-center gap-2 text-xs text-white/35">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            {t("common.loading")}
          </p>
        ) : null}

        <ul className="no-scrollbar -mx-1 mt-2 flex snap-x gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:mt-3 lg:snap-none lg:flex-col lg:overflow-visible lg:px-0">
          {topics.map((topic) => {
            const selected = current?.slug === topic.slug;
            const own = Boolean(user && topic.createdBy === user.id);
            return (
              <li
                key={topic.id}
                className={cn(
                  "flex max-w-[13rem] shrink-0 snap-start items-start gap-1 rounded-xl border p-1 transition-colors lg:max-w-none lg:shrink",
                  selected
                    ? "border-[var(--f1-red)]/60 bg-[var(--f1-red)]/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25",
                )}
              >
                <button
                  type="button"
                  onClick={() => setActive(topic.slug)}
                  className="flex min-w-0 flex-1 items-start gap-2.5 rounded-lg p-1.5 text-left"
                >
                  <span className="text-base leading-none">{topic.emoji}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold">
                        {topicTitle(topic, lang)}
                      </span>
                      {own ? (
                        <span className="shrink-0 rounded-full border border-[var(--f1-accent)]/40 px-1.5 text-[9px] uppercase tracking-[0.1em] text-[var(--f1-accent)]">
                          {t("topics.mine")}
                        </span>
                      ) : null}
                    </span>
                    {topicDescription(topic, lang) ? (
                      <span className="mt-0.5 line-clamp-2 hidden text-[11px] leading-snug text-white/35 lg:block">
                        {topicDescription(topic, lang)}
                      </span>
                    ) : null}
                    <TopicActivity
                      activity={activity.byRoom[topic.slug]}
                      lang={lang}
                    />
                  </span>
                </button>
                {(own || isAdmin) && !topic.pinned ? (
                  <button
                    type="button"
                    aria-label={t("common.delete")}
                    onClick={() => void remove(topic)}
                    className="mt-1.5 shrink-0 rounded p-1 text-white/25 transition-colors hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </li>
            );
          })}
          {user && canWrite && !setupNeeded && !formOpen ? (
            <li className="shrink-0 snap-start lg:hidden">
              <button
                type="button"
                onClick={() => setFormOpen(true)}
                aria-label={t("topics.create")}
                className="flex h-full items-center gap-1.5 rounded-xl border border-dashed border-white/20 px-3 py-2 text-sm font-semibold text-white/55 transition-colors hover:border-[var(--f1-red)]/60 hover:text-white"
              >
                <Plus className="h-4 w-4 shrink-0" />
                {t("topics.create")}
              </button>
            </li>
          ) : null}
        </ul>

        {setupNeeded ? (
          <p className="mt-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.07] p-3 text-[11px] leading-relaxed text-amber-200/80">
            {t("topics.setup")}
          </p>
        ) : null}

        {isAdmin && !setupNeeded && !activity.loading && !activity.available ? (
          <p className="mt-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-3 text-[11px] leading-relaxed text-amber-200/70">
            {t("topics.activitySetup")}
          </p>
        ) : null}

        {user && canWrite && !setupNeeded ? (
          formOpen ? (
            <form
              onSubmit={create}
              className="mt-3 space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
                  {t("topics.create")}
                </span>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  aria-label={t("topics.cancel")}
                  className="text-white/35 transition-colors hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={60}
                placeholder={t("topics.namePlaceholder")}
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm outline-none placeholder:text-white/25 focus:border-[var(--f1-red)]/60"
              />
              <input
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={200}
                placeholder={t("topics.descPlaceholder")}
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs outline-none placeholder:text-white/25 focus:border-[var(--f1-red)]/60"
              />
              <div className="flex flex-wrap gap-1">
                {EMOJI_CHOICES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setEmoji(item)}
                    className={cn(
                      "h-7 w-7 rounded-lg border text-sm transition-colors",
                      emoji === item
                        ? "border-[var(--f1-red)] bg-[var(--f1-red)]/15"
                        : "border-white/10 hover:border-white/30",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={saving || title.trim().length < 2}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--f1-red)] py-2 text-sm font-semibold transition-transform enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {t("topics.submit")}
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="mt-3 hidden w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 py-2.5 text-sm font-semibold text-white/60 transition-colors hover:border-[var(--f1-red)]/60 hover:text-white lg:inline-flex"
            >
              <Plus className="h-4 w-4" />
              {t("topics.create")}
            </button>
          )
        ) : null}

        {!user && !setupNeeded ? (
          <p className="mt-3 text-[11px] text-white/30">
            {t("topics.needAuth")}
          </p>
        ) : null}

        {error ? (
          <p className="mt-2 text-[11px] text-red-400/90">{error}</p>
        ) : null}
      </aside>

      {current ? (
        <ChatRoom
          key={current.slug}
          room={current.slug}
          title={`${current.emoji} ${topicTitle(current, lang)}`}
          subtitle={topicDescription(current, lang)}
        />
      ) : null}
    </div>
  );
}
