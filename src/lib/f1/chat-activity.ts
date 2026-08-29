"use client";

import { useCallback, useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

export type RoomActivity = {
  room: string;
  messages: number;
  today: number;
  people: number;
  lastAt: string | null;
  lastAuthor: string | null;
};

type Row = {
  room: string;
  messages: number | null;
  messages_today: number | null;
  people: number | null;
  last_at: string | null;
  last_author: string | null;
};

export type ChatActivityState = {
  byRoom: Record<string, RoomActivity>;
  available: boolean;
  loading: boolean;
  reload: () => Promise<void>;
};

export function useChatActivity(): ChatActivityState {
  const supabase = getBrowserSupabase();
  const [byRoom, setByRoom] = useState<Record<string, RoomActivity>>({});
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!supabase) {
      setAvailable(false);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from(TABLES.chatActivity)
      .select("room, messages, messages_today, people, last_at, last_author");

    if (error) {
      setAvailable(false);
      setLoading(false);
      return;
    }

    const rows = (data ?? []) as Row[];
    setByRoom(
      Object.fromEntries(
        rows.map((row) => [
          row.room,
          {
            room: row.room,
            messages: row.messages ?? 0,
            today: row.messages_today ?? 0,
            people: row.people ?? 0,
            lastAt: row.last_at,
            lastAuthor: row.last_author,
          },
        ]),
      ),
    );
    setAvailable(true);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!supabase) return;
    const channel = supabase
      .channel("chat-activity")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: TABLES.chatMessages },
        () => {
          void load();
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, load]);

  return { byRoom, available, loading, reload: load };
}
