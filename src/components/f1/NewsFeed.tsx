"use client";

import { LayoutGrid, List, Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { NewsModal } from "@/components/f1/NewsModal";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { useLang } from "@/contexts/lang-context";
import { timeAgo } from "@/lib/f1/format";
import type { NewsItem } from "@/lib/f1/types";
import { cn } from "@/lib/utils";

type Props = {
  items: NewsItem[];
  topics: string[];
  compact?: boolean;
};

export function NewsFeed({ items, topics, compact = false }: Props) {
  const { lang, t } = useLang();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [source, setSource] = useState("all");
  const [sort, setSort] = useState("fresh");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [openItem, setOpenItem] = useState<NewsItem | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("item");
    if (!wanted) return;
    const target = items.find((item) => item.url === wanted);
    if (target) {
      setOpenItem(target);
      return;
    }
    setMissing(true);
  }, [items]);

  const sources = useMemo(
    () => [...new Set(items.map((item) => item.source))],
    [items],
  );

  const topicOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t("news.allTopics"), hint: String(items.length) },
      ...topics.map((tag) => ({
        value: tag,
        label: tag,
        hint: String(items.filter((item) => item.tags.includes(tag)).length),
        color: "#ff8000",
      })),
    ],
    [topics, items, t],
  );

  const sourceOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t("news.allSources") },
      ...sources.map((name) => ({
        value: name,
        label: name,
        color: "#3671c6",
      })),
    ],
    [sources, t],
  );

  const sortOptions: SelectOption[] = useMemo(
    () => [
      { value: "fresh", label: t("news.sortFresh"), color: "#00d7b6" },
      { value: "old", label: t("news.sortOld"), color: "#6692ff" },
      { value: "az", label: t("news.sortAz"), color: "#ff87bc" },
    ],
    [t],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const result = items.filter((item) => {
      if (topic !== "all" && !item.tags.includes(topic)) return false;
      if (source !== "all" && item.source !== source) return false;
      if (!needle) return true;
      return (
        item.title.toLowerCase().includes(needle) ||
        item.summary.toLowerCase().includes(needle)
      );
    });

    return result.sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title, lang);
      if (sort === "old") return a.publishedAt.localeCompare(b.publishedAt);
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [items, query, topic, source, sort, lang]);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <label className="relative min-w-0 flex-1">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              {t("common.search")}
            </span>
            <Search className="pointer-events-none absolute bottom-3 left-3.5 h-4 w-4 text-white/35" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("news.searchPlaceholder")}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-[var(--f1-red)]/60"
            />
          </label>

          <CustomSelect
            label={t("news.topic")}
            options={topicOptions}
            value={topic}
            onChange={setTopic}
            className="lg:w-48"
          />
          <CustomSelect
            label={t("news.sourceFilter")}
            options={sourceOptions}
            value={source}
            onChange={setSource}
            className="lg:w-52"
          />
          <CustomSelect
            label={t("news.sort")}
            options={sortOptions}
            value={sort}
            onChange={setSort}
            className="lg:w-52"
          />

          <div className="hidden items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1 lg:flex">
            {(["grid", "list"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setView(mode)}
                aria-label={
                  mode === "grid" ? t("news.viewGrid") : t("news.viewList")
                }
                className={cn(
                  "rounded-lg p-2 transition-colors",
                  view === mode
                    ? "bg-[var(--f1-red)] text-white"
                    : "text-white/45 hover:text-white",
                )}
              >
                {mode === "grid" ? (
                  <LayoutGrid className="h-4 w-4" />
                ) : (
                  <List className="h-4 w-4" />
                )}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-white/35">
          {t("news.found")}{" "}
          <span className="font-mono text-white/70">{filtered.length}</span>
        </p>
      </div>

      {missing && !openItem ? (
        <p className="mt-6 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-4 text-sm text-amber-200/80">
          {t("news.gone")}
        </p>
      ) : null}

      {!filtered.length ? (
        <p className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center text-sm text-white/45">
          {t("news.empty")}
        </p>
      ) : null}

      <div
        className={cn(
          "mt-6",
          view === "grid"
            ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
            : "flex flex-col gap-3",
        )}
      >
        {filtered.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setOpenItem(item)}
            style={{ animationDelay: `${Math.min(index, 12) * 55}ms` }}
            className={cn(
              "animate-rise-in group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--f1-red)]/50 hover:shadow-[0_20px_60px_-20px_rgba(225,6,0,0.45)]",
              view === "list" && "flex items-stretch gap-0",
            )}
          >
            <div
              className={cn(
                "relative overflow-hidden",
                view === "grid"
                  ? compact
                    ? "h-40 w-full"
                    : "h-48 w-full"
                  : "h-28 w-32 shrink-0 sm:h-32 sm:w-52",
              )}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, 420px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--f1-carbon)] via-transparent to-transparent opacity-80" />
              <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur">
                {item.tags[0]}
              </span>
            </div>

            <div className={cn("p-4", view === "list" && "flex-1 py-4 pr-5")}>
              <h3 className="text-balance line-clamp-2 text-[15px] font-bold leading-snug text-white transition-colors group-hover:text-[var(--f1-accent)]">
                {item.title}
              </h3>
              <p
                className={cn(
                  "mt-2 text-sm leading-relaxed text-white/45",
                  view === "grid" ? "line-clamp-3" : "line-clamp-2",
                )}
              >
                {item.summary}
              </p>
              <div className="mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-white/30">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--f1-red)]" />
                {item.approxDate
                  ? t("news.fresh")
                  : timeAgo(item.publishedAt, lang)}
                <span className="ml-auto normal-case tracking-normal text-white/25">
                  {item.source}
                </span>
              </div>
            </div>

            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[var(--f1-red)] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
          </button>
        ))}
      </div>

      <NewsModal item={openItem} onClose={() => setOpenItem(null)} />
    </div>
  );
}
