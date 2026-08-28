"use client";

import { useCallback, useEffect, useState } from "react";
import { EMPTY_STATS, type FanStats } from "@/lib/f1/achievements";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

type Client = NonNullable<ReturnType<typeof getBrowserSupabase>>;

async function countOf(
  supabase: Client,
  table: string,
  column: string,
  value: string,
): Promise<number> {
  const { count } = await supabase
    .from(table)
    .select(column, { count: "exact", head: true })
    .eq(column, value);
  return count ?? 0;
}

export type FanStatsState = {
  stats: FanStats;
  loading: boolean;
  reload: () => Promise<void>;
};

/**
 * Рахує активність користувача прямими count-запитами.
 * head: true — рядки не тягнуться, з бази приходить лише число.
 */
export function useFanStats(
  userId: string | undefined,
  options: { hasTeam?: boolean; hasBio?: boolean; joinedAt?: string } = {},
): FanStatsState {
  const supabase = getBrowserSupabase();
  const [stats, setStats] = useState<FanStats>(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const { hasTeam = false, hasBio = false, joinedAt } = options;

  const load = useCallback(async () => {
    if (!supabase || !userId) {
      setStats(EMPTY_STATS);
      setLoading(false);
      return;
    }
    setLoading(true);

    const [comments, chatMessages, likesGiven, votes, topics] =
      await Promise.all([
        countOf(supabase, TABLES.comments, "user_id", userId),
        countOf(supabase, TABLES.chatMessages, "user_id", userId),
        countOf(supabase, TABLES.commentLikes, "user_id", userId),
        countOf(supabase, TABLES.pollVotes, "user_id", userId),
        countOf(supabase, TABLES.chatTopics, "created_by", userId),
      ]);

    let likesReceived = 0;
    const { data: ownComments } = await supabase
      .from(TABLES.comments)
      .select("id")
      .eq("user_id", userId)
      .limit(500);

    const ids = (ownComments ?? []).map((row) => (row as { id: string }).id);
    if (ids.length) {
      const { count } = await supabase
        .from(TABLES.commentLikes)
        .select("comment_id", { count: "exact", head: true })
        .in("comment_id", ids);
      likesReceived = count ?? 0;
    }

    const days = joinedAt
      ? Math.max(
          Math.floor((Date.now() - new Date(joinedAt).getTime()) / 86_400_000),
          0,
        )
      : 0;

    setStats({
      comments,
      chatMessages,
      likesGiven,
      likesReceived,
      votes,
      topics,
      daysHere: days,
      hasTeam,
      hasBio,
    });
    setLoading(false);
  }, [supabase, userId, hasTeam, hasBio, joinedAt]);

  useEffect(() => {
    void load();
  }, [load]);

  return { stats, loading, reload: load };
}
