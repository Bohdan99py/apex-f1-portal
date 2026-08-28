"use client";

import {
  Heart,
  Loader2,
  MessageSquare,
  Send,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { displayNameOf, useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { teamLabel } from "@/lib/f1/data";
import { timeAgo } from "@/lib/f1/format";
import type { NewsItem, UserRole } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

type CommentView = {
  id: string;
  body: string;
  createdAt: string;
  userId: string;
  authorName: string;
  authorTeam: string | null;
  authorRole: UserRole;
  likes: number;
  likedByMe: boolean;
};

type RawProfile = {
  display_name?: string | null;
  username?: string | null;
  favorite_team?: string | null;
  role?: UserRole | null;
};

type RawComment = {
  id: string;
  body: string;
  created_at: string;
  user_id: string;
  [key: string]: unknown;
};

function profileOf(row: RawComment): RawProfile {
  const raw = row[TABLES.profiles];
  if (Array.isArray(raw)) return (raw[0] as RawProfile) ?? {};
  return (raw as RawProfile) ?? {};
}

export function NewsComments({ item }: { item: NewsItem }) {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, profile, configured, isAdmin, canWrite } = useAuth();
  const [comments, setComments] = useState<CommentView[]>([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error: loadError } = await supabase
      .from(TABLES.comments)
      .select(
        `id, body, created_at, user_id, ${TABLES.profiles}!user_id(display_name, username, favorite_team, role)`,
      )
      .eq("news_key", item.id)
      .order("created_at", { ascending: false })
      .limit(200);

    if (loadError) {
      setError(`${t("comments.loadError")} (${loadError.message})`);
      setLoading(false);
      return;
    }

    const rows = (data ?? []) as unknown as RawComment[];
    const ids = rows.map((row) => row.id);
    let likeRows: { comment_id: string; user_id: string }[] = [];

    if (ids.length) {
      const { data: likes } = await supabase
        .from(TABLES.commentLikes)
        .select("comment_id, user_id")
        .in("comment_id", ids);
      likeRows = likes ?? [];
    }

    setComments(
      rows.map((row) => {
        const author = profileOf(row);
        const own = likeRows.filter((like) => like.comment_id === row.id);
        return {
          id: row.id,
          body: row.body,
          createdAt: row.created_at,
          userId: row.user_id,
          authorName: author.display_name || author.username || "Fan",
          authorTeam: teamLabel(author.favorite_team),
          authorRole: (author.role as UserRole) ?? "user",
          likes: own.length,
          likedByMe: user
            ? own.some((like) => like.user_id === user.id)
            : false,
        };
      }),
    );
    setError(null);
    setLoading(false);
  }, [supabase, item.id, user, t]);

  useEffect(() => {
    void load();
  }, [load]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase || !user) return;
    const body = text.trim();
    if (!body) return;

    setSending(true);
    const { error: insertError } = await supabase.from(TABLES.comments).insert({
      news_key: item.id,
      news_title: item.title,
      news_url: item.url,
      user_id: user.id,
      body,
    });
    setSending(false);

    if (insertError) {
      setError(`${t("comments.sendError")} (${insertError.message})`);
      return;
    }
    setText("");
    setError(null);
    await load();
  };

  /**
   * Лічильник лайків завжди перечитується з бази.
   * Раніше стан лишався оптимістичним: якщо RLS відхиляла запис, серце
   * світилось, а після перезавантаження показувало нуль — і помилки ніхто не бачив.
   */
  const syncLikes = useCallback(
    async (commentId: string) => {
      if (!supabase) return;
      const { data } = await supabase
        .from(TABLES.commentLikes)
        .select("user_id")
        .eq("comment_id", commentId);
      const rows = (data ?? []) as { user_id: string }[];
      setComments((prev) =>
        prev.map((row) =>
          row.id === commentId
            ? {
                ...row,
                likes: rows.length,
                likedByMe: user
                  ? rows.some((like) => like.user_id === user.id)
                  : false,
              }
            : row,
        ),
      );
    },
    [supabase, user],
  );

  const toggleLike = async (comment: CommentView) => {
    if (!supabase || !user || !canWrite) return;
    const wasLiked = comment.likedByMe;

    setComments((prev) =>
      prev.map((row) =>
        row.id === comment.id
          ? {
              ...row,
              likedByMe: !wasLiked,
              likes: Math.max(row.likes + (wasLiked ? -1 : 1), 0),
            }
          : row,
      ),
    );

    const { error: likeError } = wasLiked
      ? await supabase
          .from(TABLES.commentLikes)
          .delete()
          .eq("comment_id", comment.id)
          .eq("user_id", user.id)
      : await supabase
          .from(TABLES.commentLikes)
          .insert({ comment_id: comment.id, user_id: user.id });

    if (likeError) {
      setError(`${t("comments.likeError")} (${likeError.message})`);
    } else {
      setError(null);
    }
    await syncLikes(comment.id);
  };

  const remove = async (id: string) => {
    if (!supabase || !user) return;
    setComments((prev) => prev.filter((row) => row.id !== id));
    const query = supabase.from(TABLES.comments).delete().eq("id", id);
    await (isAdmin ? query : query.eq("user_id", user.id));
  };

  return (
    <section className="border-t border-white/10 px-6 py-6 sm:px-8">
      <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-white/70">
        <MessageSquare className="h-4 w-4 text-[var(--f1-red)]" />
        {t("comments.title")}
        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-xs tracking-normal text-white/60">
          {comments.length}
        </span>
      </h3>

      {!configured ? (
        <p className="mt-4 rounded-xl border border-amber-400/25 bg-amber-400/[0.07] p-4 text-sm text-amber-200/80">
          {t("supabase.missing")}
        </p>
      ) : user && canWrite ? (
        <form onSubmit={submit} className="mt-4">
          <div className="flex items-start gap-3">
            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--f1-red)] to-[var(--f1-red-deep)] text-sm font-bold">
              {displayNameOf(profile, user).slice(0, 1).toUpperCase()}
            </span>
            <div className="flex-1">
              <textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                rows={3}
                maxLength={2000}
                placeholder={t("comments.placeholder")}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[var(--f1-red)]/60"
              />
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-white/30">
                  {text.length} / 2000
                </span>
                <button
                  type="submit"
                  disabled={sending || !text.trim()}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--f1-red)] px-5 py-2 text-sm font-semibold transition-transform enabled:hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {t("common.send")}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/60">
          <Link
            href={localePath(lang, "/login")}
            className="font-semibold text-[var(--f1-accent)] hover:underline"
          >
            {t("nav.login")}
          </Link>
          {" · "}
          <Link
            href={localePath(lang, "/register")}
            className="font-semibold text-[var(--f1-accent)] hover:underline"
          >
            {t("nav.register")}
          </Link>
          <span className="ml-2 text-white/45">{t("comments.needAuth")}</span>
        </p>
      )}

      {error ? <p className="mt-3 text-sm text-red-400/90">{error}</p> : null}

      <div className="mt-6 space-y-3">
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-white/40">
            <Loader2 className="h-4 w-4 animate-spin" /> {t("comments.loading")}
          </div>
        ) : null}

        {!loading && configured && !comments.length ? (
          <p className="text-sm text-white/35">{t("comments.empty")}</p>
        ) : null}

        {comments.map((comment, index) => {
          const own = user?.id === comment.userId;
          return (
            <article
              key={comment.id}
              style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
              className="animate-rise-in rounded-xl border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-white/15"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold">
                    {comment.authorName.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="leading-tight">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-white/90">
                      {comment.authorName}
                      {comment.authorRole === "admin" ? (
                        <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
                      ) : null}
                    </p>
                    <p className="text-[11px] text-white/35">
                      {timeAgo(comment.createdAt, lang)}
                      {comment.authorTeam ? ` · ${comment.authorTeam}` : ""}
                    </p>
                  </div>
                </div>
                {own || isAdmin ? (
                  <button
                    type="button"
                    onClick={() => remove(comment.id)}
                    aria-label={
                      own ? t("common.delete") : t("comments.deletedByAdmin")
                    }
                    title={
                      own ? t("common.delete") : t("comments.deletedByAdmin")
                    }
                    className={cn(
                      "rounded-lg p-1.5 transition-colors hover:bg-white/5",
                      own
                        ? "text-white/30 hover:text-red-400"
                        : "text-amber-300/70 hover:text-amber-300",
                    )}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                ) : null}
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-white/75">
                {comment.body}
              </p>

              <button
                type="button"
                disabled={!canWrite}
                onClick={() => toggleLike(comment)}
                className={cn(
                  "mt-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-all",
                  comment.likedByMe
                    ? "border-[var(--f1-red)]/50 bg-[var(--f1-red)]/12 text-[var(--f1-accent)]"
                    : "border-white/10 text-white/45 enabled:hover:border-white/30 enabled:hover:text-white/80",
                  !canWrite && "cursor-not-allowed opacity-60",
                )}
              >
                <Heart
                  className={cn(
                    "h-3.5 w-3.5",
                    comment.likedByMe && "fill-current",
                  )}
                />
                {comment.likes}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
