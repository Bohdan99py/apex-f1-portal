"use client";

import { Loader2, Radio, Send, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { EmojiPicker } from "@/components/ui/EmojiPicker";
import { displayNameOf, useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { timeAgo } from "@/lib/f1/format";
import { localePath } from "@/lib/i18n-site/path";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  body: string;
  createdAt: string;
  userId: string;
  authorName: string;
};

type RawProfile = { display_name?: string | null; username?: string | null };

type RawMessage = {
  id: string;
  body: string;
  created_at: string;
  user_id: string;
  [key: string]: unknown;
};

function nameOf(row: RawMessage): string {
  const raw = row[TABLES.profiles];
  const profile = (Array.isArray(raw) ? raw[0] : raw) as RawProfile | undefined;
  return profile?.display_name || profile?.username || "Fan";
}

export function ChatRoom({
  room = "paddock",
  title,
  subtitle,
}: {
  room?: string;
  title?: string;
  subtitle?: string | null;
}) {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, profile, configured, canWrite, isAdmin } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data, error: loadError } = await supabase
      .from(TABLES.chatMessages)
      .select(
        `id, body, created_at, user_id, ${TABLES.profiles}!user_id(display_name, username)`,
      )
      .eq("room", room)
      .order("created_at", { ascending: false })
      .limit(100);

    if (loadError) {
      setError(t("chat.loadError"));
      setLoading(false);
      return;
    }

    const rows = ((data ?? []) as unknown as RawMessage[]).reverse();
    setMessages(
      rows.map((row) => ({
        id: row.id,
        body: row.body,
        createdAt: row.created_at,
        userId: row.user_id,
        authorName: nameOf(row),
      })),
    );
    setError(null);
    setLoading(false);
  }, [supabase, room, t]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!supabase) return;
    const channel = supabase
      .channel(`chat-${room}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: TABLES.chatMessages,
          filter: `room=eq.${room}`,
        },
        () => {
          void load();
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, room, load]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase || !user) return;
    const body = text.trim();
    if (!body) return;

    setSending(true);
    const { error: insertError } = await supabase
      .from(TABLES.chatMessages)
      .insert({ room, user_id: user.id, body });
    setSending(false);

    if (insertError) {
      setError(t("chat.sendError"));
      return;
    }
    setText("");
    await load();
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const insertEmoji = (emoji: string) => {
    const input = inputRef.current;
    const start = input?.selectionStart ?? text.length;
    const end = input?.selectionEnd ?? start;
    const next = `${text.slice(0, start)}${emoji}${text.slice(end)}`.slice(
      0,
      1000,
    );
    setText(next);
    if (!input) return;
    const caret = Math.min(start + emoji.length, next.length);
    window.requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(caret, caret);
    });
  };

  const remove = async (id: string, ownMessage: boolean) => {
    if (!supabase || !user) return;
    setMessages((prev) => prev.filter((message) => message.id !== id));
    const query = supabase.from(TABLES.chatMessages).delete().eq("id", id);
    await (ownMessage && !isAdmin ? query.eq("user_id", user.id) : query);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--f1-red)] opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--f1-red)]" />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold uppercase tracking-[0.14em]">
              {title ?? t("chat.title")}
            </h2>
            {subtitle ? (
              <p className="truncate text-[11px] text-white/35">{subtitle}</p>
            ) : null}
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-white/35">
          <Radio className="h-3.5 w-3.5" />
          {messages.length} {t("chat.messages")}
        </span>
      </div>

      <div className="h-[44svh] max-h-[26rem] min-h-[15rem] space-y-3 overflow-y-auto px-4 py-4 sm:px-5 lg:h-[34vh] lg:max-h-[420px] lg:min-h-[220px]">
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-white/40">
            <Loader2 className="h-4 w-4 animate-spin" /> {t("chat.connecting")}
          </div>
        ) : null}

        {!loading && !messages.length ? (
          <p className="text-sm text-white/35">{t("chat.empty")}</p>
        ) : null}

        {messages.map((message, index) => {
          const own = message.userId === user?.id;
          return (
            <div
              key={message.id}
              style={{ animationDelay: `${Math.min(index, 10) * 30}ms` }}
              className={cn(
                "animate-rise-in group flex gap-3",
                own && "flex-row-reverse",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  own
                    ? "bg-gradient-to-br from-[var(--f1-red)] to-[var(--f1-red-deep)]"
                    : "bg-white/10",
                )}
              >
                {message.authorName.slice(0, 1).toUpperCase()}
              </span>
              <div
                className={cn(
                  "max-w-[78%] rounded-2xl border px-4 py-2.5",
                  own
                    ? "border-[var(--f1-red)]/35 bg-[var(--f1-red)]/10"
                    : "border-white/10 bg-white/[0.04]",
                )}
              >
                <p className="flex items-center gap-2 text-[11px] text-white/40">
                  <span>
                    {own ? t("chat.you") : message.authorName} ·{" "}
                    {timeAgo(message.createdAt, lang)}
                  </span>
                  {own || isAdmin ? (
                    <button
                      type="button"
                      onClick={() => remove(message.id, own)}
                      aria-label={t("common.delete")}
                      className="opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </p>
                <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-white/85">
                  {message.body}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-white/10 p-3 sm:p-4">
        {error ? <p className="mb-3 text-sm text-red-400/90">{error}</p> : null}

        {!configured ? (
          <p className="rounded-xl border border-amber-400/25 bg-amber-400/[0.07] p-4 text-sm text-amber-200/80">
            {t("chat.missing")}
          </p>
        ) : user && canWrite ? (
          <form onSubmit={submit} className="flex items-center gap-2 sm:gap-3">
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--f1-red)] to-[var(--f1-red-deep)] text-sm font-bold sm:flex">
              {displayNameOf(profile, user).slice(0, 1).toUpperCase()}
            </span>
            <EmojiPicker onPick={insertEmoji} disabled={sending} />
            <input
              ref={inputRef}
              value={text}
              onChange={(event) => setText(event.target.value)}
              maxLength={1000}
              placeholder={t("chat.placeholder")}
              size={1}
              className="w-full min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-[var(--f1-red)]/60 sm:px-5"
            />
            <button
              type="submit"
              disabled={sending || !text.trim()}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--f1-red)] px-4 py-2.5 text-sm font-semibold transition-transform enabled:hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
            >
              {sending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">{t("common.send")}</span>
            </button>
          </form>
        ) : (
          <p className="text-sm text-white/55">
            <Link
              href={localePath(lang, "/login")}
              className="font-semibold text-[var(--f1-accent)] hover:underline"
            >
              {t("nav.login")}
            </Link>{" "}
            — {t("chat.needAuth")}
          </p>
        )}
      </div>
    </div>
  );
}
