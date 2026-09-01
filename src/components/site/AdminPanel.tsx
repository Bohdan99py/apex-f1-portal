"use client";

import { Loader2, ShieldCheck, ShieldOff, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { timeAgo } from "@/lib/f1/format";
import type { UserRole } from "@/lib/f1/types";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

type Row = {
  id: string;
  body: string;
  created_at: string;
  user_id: string;
  news_title?: string | null;
};

type ProfileRow = {
  id: string;
  username: string;
  display_name: string;
  role: UserRole;
  created_at: string;
};

const TABS = ["comments", "chat", "users"] as const;
type Tab = (typeof TABS)[number];

export function AdminPanel() {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { isAdmin, ready, user } = useAuth();
  const [tab, setTab] = useState<Tab>("comments");
  const [comments, setComments] = useState<Row[]>([]);
  const [chat, setChat] = useState<Row[]>([]);
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!supabase || !isAdmin) {
      setLoading(false);
      return;
    }
    setLoading(true);

    const [commentRes, chatRes, profileRes] = await Promise.all([
      supabase
        .from(TABLES.comments)
        .select("id, body, created_at, user_id, news_title")
        .order("created_at", { ascending: false })
        .limit(50),
      supabase
        .from(TABLES.chatMessages)
        .select("id, body, created_at, user_id")
        .order("created_at", { ascending: false })
        .limit(50),
      supabase
        .from(TABLES.profiles)
        .select("id, username, display_name, role, created_at")
        .order("created_at", { ascending: false })
        .limit(100),
    ]);

    setComments((commentRes.data ?? []) as Row[]);
    setChat((chatRes.data ?? []) as Row[]);
    setProfiles((profileRes.data ?? []) as ProfileRow[]);
    setLoading(false);
  }, [supabase, isAdmin]);

  useEffect(() => {
    void load();
  }, [load]);

  if (!ready) {
    return (
      <div className="flex items-center gap-2 text-sm text-white/40">
        <Loader2 className="h-4 w-4 animate-spin" /> {t("common.loading")}
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-5 sm:p-6 text-sm text-amber-200/80">
        {t("admin.denied")}
      </p>
    );
  }

  const removeComment = async (id: string) => {
    if (!supabase) return;
    setComments((prev) => prev.filter((row) => row.id !== id));
    await supabase.from(TABLES.comments).delete().eq("id", id);
  };

  const removeChat = async (id: string) => {
    if (!supabase) return;
    setChat((prev) => prev.filter((row) => row.id !== id));
    await supabase.from(TABLES.chatMessages).delete().eq("id", id);
  };

  const setRole = async (id: string, role: UserRole) => {
    if (!supabase) return;
    setProfiles((prev) =>
      prev.map((row) => (row.id === id ? { ...row, role } : row)),
    );
    await supabase.from(TABLES.profiles).update({ role }).eq("id", id);
  };

  const tabLabel: Record<Tab, string> = {
    comments: `${t("admin.comments")} (${comments.length})`,
    chat: `${t("admin.chat")} (${chat.length})`,
    users: `${t("admin.users")} (${profiles.length})`,
  };

  return (
    <div>
      <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300",
              tab === item
                ? "bg-[var(--f1-red)] text-white shadow-lg shadow-[var(--f1-red)]/25"
                : "text-white/50 hover:text-white",
            )}
          >
            {tabLabel[item]}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-6 flex items-center gap-2 text-sm text-white/40">
          <Loader2 className="h-4 w-4 animate-spin" /> {t("common.loading")}
        </div>
      ) : null}

      {tab === "users" ? (
        <ul className="mt-6 space-y-2.5">
          {profiles.map((row, index) => (
            <li
              key={row.id}
              style={{ animationDelay: `${Math.min(index, 10) * 35}ms` }}
              className="animate-rise-in flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold">
                {row.display_name.slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">
                  {row.display_name}{" "}
                  <span className="text-white/35">@{row.username}</span>
                </p>
                <p className="text-xs text-white/35">
                  {t(`role.${row.role}` as "role.user")} ·{" "}
                  {timeAgo(row.created_at, lang)}
                </p>
              </div>
              {row.id === user?.id ? null : row.role === "admin" ? (
                <button
                  type="button"
                  onClick={() => setRole(row.id, "user")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:border-white/40"
                >
                  <ShieldOff className="h-3.5 w-3.5" />
                  {t("admin.makeUser")}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setRole(row.id, "admin")}
                  className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 px-3.5 py-1.5 text-xs text-amber-300 transition-colors hover:border-amber-400/80"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t("admin.makeAdmin")}
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-6 space-y-2.5">
          {(tab === "comments" ? comments : chat).map((row, index) => (
            <li
              key={row.id}
              style={{ animationDelay: `${Math.min(index, 10) * 35}ms` }}
              className="animate-rise-in rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {row.news_title ? (
                    <p className="line-clamp-1 text-xs text-white/40">
                      {row.news_title}
                    </p>
                  ) : null}
                  <p className="mt-1 whitespace-pre-wrap text-sm text-white/75">
                    {row.body}
                  </p>
                  <p className="mt-2 text-[11px] text-white/30">
                    {timeAgo(row.created_at, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    tab === "comments" ? removeComment(row.id) : removeChat(row.id)
                  }
                  aria-label={t("common.delete")}
                  className="rounded-lg p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}

          {!loading && !(tab === "comments" ? comments : chat).length ? (
            <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 text-sm text-white/45">
              {t("admin.empty")}
            </p>
          ) : null}
        </ul>
      )}
    </div>
  );
}
