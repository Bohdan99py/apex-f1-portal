"use client";

import { useCallback, useEffect, useState } from "react";
import { EMPTY_STATS, type FanStats } from "@/lib/f1/achievements";
import {
  type PredictionScore,
  scorePredictions,
  WINNER_POLL_PREFIX,
} from "@/lib/f1/predictions";
import { useSeason } from "@/lib/f1/season-client";
import { readVisitedRaces } from "@/lib/f1/visited-races";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

type Client = NonNullable<ReturnType<typeof getBrowserSupabase>>;

const EMPTY_PREDICTIONS: PredictionScore = {
  rows: [],
  made: 0,
  resolved: 0,
  correct: 0,
  accuracy: null,
};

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
  predictions: PredictionScore;
  loading: boolean;
  reload: () => Promise<void>;
};

/**
 * Рахує активність користувача прямими count-запитами.
 * head: true — рядки не тягнуться, з бази приходить лише число.
 */
export function useFanStats(
  userId: string | undefined,
  options: {
    hasTeam?: boolean;
    hasBio?: boolean;
    hasDriver?: boolean;
    joinedAt?: string;
  } = {},
): FanStatsState {
  const supabase = getBrowserSupabase();
  const { rounds } = useSeason();
  const [stats, setStats] = useState<FanStats>(EMPTY_STATS);
  const [predictions, setPredictions] =
    useState<PredictionScore>(EMPTY_PREDICTIONS);
  const [loading, setLoading] = useState(true);
  const {
    hasTeam = false,
    hasBio = false,
    hasDriver = false,
    joinedAt,
  } = options;

  const load = useCallback(async () => {
    if (!supabase || !userId) {
      setStats(EMPTY_STATS);
      setPredictions(EMPTY_PREDICTIONS);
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

    const { data: ownVotes } = await supabase
      .from(TABLES.pollVotes)
      .select("poll_key, option_id")
      .eq("user_id", userId)
      .like("poll_key", `${WINNER_POLL_PREFIX}%`);

    const score = scorePredictions(
      (ownVotes ?? []) as { poll_key: string; option_id: string }[],
      rounds,
    );

    const { data: raceChat } = await supabase
      .from(TABLES.chatMessages)
      .select("room")
      .eq("user_id", userId)
      .like("room", "race-r%")
      .limit(1000);

    const raceRooms = new Set(
      (raceChat ?? []).map((row) => (row as { room: string }).room),
    ).size;

    const days = joinedAt
      ? Math.max(
          Math.floor((Date.now() - new Date(joinedAt).getTime()) / 86_400_000),
          0,
        )
      : 0;

    setPredictions(score);
    setStats({
      comments,
      chatMessages,
      likesGiven,
      likesReceived,
      votes,
      topics,
      daysHere: days,
      predictions: score.made,
      predictionsCorrect: score.correct,
      raceRooms,
      racesVisited: readVisitedRaces().length,
      hasTeam,
      hasBio,
      hasDriver,
    });
    setLoading(false);
  }, [supabase, userId, hasTeam, hasBio, hasDriver, joinedAt, rounds]);

  useEffect(() => {
    void load();
  }, [load]);

  return { stats, predictions, loading, reload: load };
}
