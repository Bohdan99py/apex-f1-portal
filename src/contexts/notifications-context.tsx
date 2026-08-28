"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "@/contexts/auth-context";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

export type NotificationKind =
  | "comment_like"
  | "comment_reply"
  | "topic_message"
  | "topic_new"
  | "system";

export type NotificationItem = {
  id: string;
  kind: NotificationKind;
  subject: string | null;
  link: string | null;
  actorName: string | null;
  readAt: string | null;
  createdAt: string;
};

type State = {
  items: NotificationItem[];
  unread: number;
  loading: boolean;
  /** false, якщо таблиці ще немає — тоді дзвіночок просто не показуємо. */
  available: boolean;
  reload: () => Promise<void>;
  markAllRead: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
  clearRead: () => Promise<void>;
};

const NotificationsContext = createContext<State>({
  items: [],
  unread: 0,
  loading: false,
  available: false,
  reload: async () => undefined,
  markAllRead: async () => undefined,
  markRead: async () => undefined,
  clearRead: async () => undefined,
});

type RawProfile = { display_name?: string | null; username?: string | null };

type RawRow = {
  id: string;
  kind: NotificationKind;
  subject: string | null;
  link: string | null;
  read_at: string | null;
  created_at: string;
  [key: string]: unknown;
};

function actorOf(row: RawRow): string | null {
  const raw = row[TABLES.profiles];
  const profile = (Array.isArray(raw) ? raw[0] : raw) as RawProfile | undefined;
  return profile?.display_name || profile?.username || null;
}

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const supabase = getBrowserSupabase();
  const { user } = useAuth();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState(false);

  const load = useCallback(async () => {
    if (!supabase || !user) {
      setItems([]);
      setAvailable(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from(TABLES.notifications)
      .select(
        `id, kind, subject, link, read_at, created_at, ${TABLES.profiles}!actor_id(display_name, username)`,
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(40);

    if (error) {
      setAvailable(false);
      setItems([]);
      setLoading(false);
      return;
    }

    setAvailable(true);
    setItems(
      ((data ?? []) as unknown as RawRow[]).map((row) => ({
        id: row.id,
        kind: row.kind,
        subject: row.subject,
        link: row.link,
        actorName: actorOf(row),
        readAt: row.read_at,
        createdAt: row.created_at,
      })),
    );
    setLoading(false);
  }, [supabase, user]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!supabase || !user) return;
    const channel = supabase
      .channel(`notifications-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: TABLES.notifications,
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          void load();
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, user, load]);

  const markRead = useCallback(
    async (id: string) => {
      if (!supabase || !user) return;
      setItems((prev) =>
        prev.map((item) =>
          item.id === id && !item.readAt
            ? { ...item, readAt: new Date().toISOString() }
            : item,
        ),
      );
      await supabase
        .from(TABLES.notifications)
        .update({ read_at: new Date().toISOString() })
        .eq("id", id)
        .eq("user_id", user.id);
    },
    [supabase, user],
  );

  const markAllRead = useCallback(async () => {
    if (!supabase || !user) return;
    const now = new Date().toISOString();
    setItems((prev) =>
      prev.map((item) => (item.readAt ? item : { ...item, readAt: now })),
    );
    await supabase
      .from(TABLES.notifications)
      .update({ read_at: now })
      .eq("user_id", user.id)
      .is("read_at", null);
  }, [supabase, user]);

  const clearRead = useCallback(async () => {
    if (!supabase || !user) return;
    setItems((prev) => prev.filter((item) => !item.readAt));
    await supabase
      .from(TABLES.notifications)
      .delete()
      .eq("user_id", user.id)
      .not("read_at", "is", null);
  }, [supabase, user]);

  const value = useMemo<State>(
    () => ({
      items,
      unread: items.filter((item) => !item.readAt).length,
      loading,
      available,
      reload: load,
      markAllRead,
      markRead,
      clearRead,
    }),
    [items, loading, available, load, markAllRead, markRead, clearRead],
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications(): State {
  return useContext(NotificationsContext);
}
