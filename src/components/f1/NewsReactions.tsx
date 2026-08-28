"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import type { DictKey } from "@/lib/i18n-site/dict";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

const REACTIONS: { key: ReactionKey; emoji: string; label: DictKey }[] = [
  { key: "fire", emoji: "🔥", label: "reactions.fire" },
  { key: "clap", emoji: "👏", label: "reactions.clap" },
  { key: "wow", emoji: "😮", label: "reactions.wow" },
  { key: "angry", emoji: "😡", label: "reactions.angry" },
];

type ReactionKey = "fire" | "clap" | "wow" | "angry";

export function NewsReactions({ newsKey }: { newsKey: string }) {
  const supabase = getBrowserSupabase();
  const { t } = useLang();
  const { user, canWrite } = useAuth();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [mine, setMine] = useState<ReactionKey | null>(null);

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from(TABLES.newsReactions)
      .select("reaction, user_id")
      .eq("news_key", newsKey);

    const rows = data ?? [];
    const next: Record<string, number> = {};
    for (const row of rows) {
      next[row.reaction] = (next[row.reaction] ?? 0) + 1;
    }
    setCounts(next);
    setMine(
      (rows.find((row) => row.user_id === user?.id)?.reaction as ReactionKey) ??
        null,
    );
  }, [supabase, newsKey, user?.id]);

  useEffect(() => {
    void load();
  }, [load]);

  const react = async (key: ReactionKey) => {
    if (!supabase || !user || !canWrite) return;
    const removing = mine === key;

    setCounts((prev) => {
      const next = { ...prev };
      if (mine) next[mine] = Math.max((next[mine] ?? 1) - 1, 0);
      if (!removing) next[key] = (next[key] ?? 0) + 1;
      return next;
    });
    setMine(removing ? null : key);

    if (removing) {
      await supabase
        .from(TABLES.newsReactions)
        .delete()
        .eq("news_key", newsKey)
        .eq("user_id", user.id);
      return;
    }

    await supabase
      .from(TABLES.newsReactions)
      .upsert(
        { news_key: newsKey, user_id: user.id, reaction: key },
        { onConflict: "news_key,user_id" },
      );
  };

  return (
    <div className="flex flex-wrap gap-2">
      {REACTIONS.map((reaction) => {
        const active = mine === reaction.key;
        return (
          <button
            key={reaction.key}
            type="button"
            disabled={!canWrite}
            title={canWrite ? t(reaction.label) : t("reactions.needAuth")}
            onClick={() => react(reaction.key)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all duration-200",
              active
                ? "border-[var(--f1-red)]/60 bg-[var(--f1-red)]/15 text-white"
                : "border-white/10 bg-white/[0.03] text-white/60 enabled:hover:-translate-y-0.5 enabled:hover:border-white/30",
              !canWrite && "cursor-not-allowed opacity-70",
            )}
          >
            <span className="text-base leading-none">{reaction.emoji}</span>
            <span className="font-mono text-xs">{counts[reaction.key] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}
