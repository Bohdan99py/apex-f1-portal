"use client";

import {
  Bell,
  CheckCheck,
  Heart,
  Loader2,
  MessagesSquare,
  Sparkles,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import {
  type NotificationKind,
  useNotifications,
} from "@/contexts/notifications-context";
import { timeAgo } from "@/lib/f1/format";
import type { DictKey } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

const KIND_KEY: Record<NotificationKind, DictKey> = {
  comment_like: "notif.commentLike",
  comment_reply: "notif.commentReply",
  topic_message: "notif.topicMessage",
  topic_new: "notif.topicNew",
  system: "notif.system",
};

const KIND_ICON: Record<NotificationKind, typeof Bell> = {
  comment_like: Heart,
  comment_reply: MessagesSquare,
  topic_message: MessagesSquare,
  topic_new: Sparkles,
  system: Bell,
};

export function NotificationBell() {
  const { lang, t } = useLang();
  const {
    items,
    unread,
    loading,
    available,
    markAllRead,
    markRead,
    clearRead,
  } = useNotifications();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!available) return null;

  return (
    <div className="relative" ref={boxRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t("notif.title")}
        aria-expanded={open}
        className={cn(
          "relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
          unread > 0
            ? "border-[var(--f1-red)]/60 bg-[var(--f1-red)]/10 text-white"
            : "border-white/12 bg-white/[0.04] text-white/65 hover:border-white/30 hover:text-white",
        )}
      >
        <Bell className="h-4 w-4" />
        {unread > 0 ? (
          <span className="absolute -right-0.5 -top-0.5 flex min-w-[1.1rem] items-center justify-center rounded-full bg-[var(--f1-red)] px-1 font-mono text-[10px] font-bold leading-4 text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="animate-rise-in absolute right-0 top-8 sm:p-12 z-[140] w-[min(22rem,88vw)] overflow-hidden rounded-2xl border border-white/12 bg-[var(--f1-surface)] shadow-2xl">
          <header className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              {t("notif.title")}
              {unread > 0 ? (
                <span className="ml-2 font-mono text-[var(--f1-red)]">
                  {t("notif.unread", { count: unread })}
                </span>
              ) : null}
            </span>
            <span className="flex items-center gap-1">
              {unread > 0 ? (
                <button
                  type="button"
                  onClick={() => void markAllRead()}
                  title={t("notif.markAll")}
                  aria-label={t("notif.markAll")}
                  className="rounded-lg p-1.5 text-white/40 transition-colors hover:text-white"
                >
                  <CheckCheck className="h-4 w-4" />
                </button>
              ) : null}
              {items.some((item) => item.readAt) ? (
                <button
                  type="button"
                  onClick={() => void clearRead()}
                  title={t("notif.clear")}
                  aria-label={t("notif.clear")}
                  className="rounded-lg p-1.5 text-white/40 transition-colors hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              ) : null}
            </span>
          </header>

          <div className="max-h-[60vh] overflow-y-auto">
            {loading ? (
              <p className="flex items-center gap-2 px-4 py-4 text-sm text-white/40">
                <Loader2 className="h-4 w-4 animate-spin" />
                {t("common.loading")}
              </p>
            ) : null}

            {!loading && !items.length ? (
              <p className="px-4 py-6 text-sm leading-relaxed text-white/35">
                {t("notif.empty")}
              </p>
            ) : null}

            <ul>
              {items.map((item) => {
                const Icon = KIND_ICON[item.kind];
                const line = t(KIND_KEY[item.kind], {
                  actor: item.actorName ?? t("notif.someone"),
                });
                return (
                  <li key={item.id}>
                    <Link
                      href={localePath(lang, item.link ?? "/community")}
                      prefetch={false}
                      onClick={() => {
                        void markRead(item.id);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex gap-3 border-b border-white/[0.06] px-4 py-3 transition-colors last:border-0 hover:bg-white/[0.04]",
                        !item.readAt && "bg-[var(--f1-red)]/[0.06]",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                          item.readAt
                            ? "bg-white/8 text-white/40"
                            : "bg-[var(--f1-red)]/15 text-[var(--f1-red)]",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-snug text-white/85">
                          {line}
                        </span>
                        {item.subject ? (
                          <span className="mt-0.5 block truncate text-xs text-white/40">
                            {t("notif.about", { subject: item.subject })}
                          </span>
                        ) : null}
                        <span className="mt-1 block font-mono text-[10px] text-white/25">
                          {timeAgo(item.createdAt, lang)}
                        </span>
                      </span>
                      {!item.readAt ? (
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--f1-red)]" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
