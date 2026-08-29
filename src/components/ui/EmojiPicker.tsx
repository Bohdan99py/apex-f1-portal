"use client";

import { Smile } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import type { DictKey } from "@/lib/i18n-site/dict";
import { cn } from "@/lib/utils";

type Group = { key: DictKey; items: string[] };

const GROUPS: Group[] = [
  {
    key: "emoji.groupRace",
    items: [
      "🏁",
      "🏎️",
      "🚦",
      "🛞",
      "⛽",
      "🔧",
      "🛠️",
      "🧯",
      "🚧",
      "⏱️",
      "📻",
      "🎧",
      "🏆",
      "🥇",
      "🥈",
      "🥉",
      "🎖️",
      "🏅",
      "📈",
      "📉",
      "🌧️",
      "☀️",
      "💨",
      "🧊",
      "🗺️",
      "🎫",
      "🔮",
      "🧑‍🚀",
    ],
  },
  {
    key: "emoji.groupFace",
    items: [
      "😀",
      "😄",
      "😁",
      "😆",
      "😅",
      "🤣",
      "😂",
      "🙂",
      "😉",
      "😍",
      "🥰",
      "😘",
      "😎",
      "🤩",
      "🥳",
      "🤗",
      "🤔",
      "🤨",
      "😐",
      "🙄",
      "😏",
      "😮",
      "😲",
      "😳",
      "🥺",
      "😢",
      "😭",
      "😤",
      "😠",
      "😡",
      "🤬",
      "🤯",
      "😱",
      "😨",
      "😴",
      "🤒",
      "🥴",
      "😵",
      "🤠",
      "🥹",
    ],
  },
  {
    key: "emoji.groupHands",
    items: [
      "👍",
      "👎",
      "👏",
      "🙌",
      "🤝",
      "🙏",
      "✊",
      "👊",
      "🤞",
      "✌️",
      "🤟",
      "🤙",
      "👋",
      "💪",
      "🫡",
      "🫶",
      "👌",
      "🤌",
    ],
  },
  {
    key: "emoji.groupOther",
    items: [
      "❤️",
      "🧡",
      "💛",
      "💚",
      "💙",
      "💜",
      "🖤",
      "🤍",
      "💔",
      "✨",
      "⭐",
      "🌟",
      "💫",
      "⚡",
      "🔥",
      "💥",
      "💯",
      "🎉",
      "🎊",
      "🍿",
      "☕",
      "🍺",
      "👀",
      "🧠",
      "💤",
      "❓",
      "❗",
      "✅",
      "❌",
      "🤖",
    ],
  },
];

export function EmojiPicker({
  onPick,
  disabled = false,
}: {
  onPick: (emoji: string) => void;
  disabled?: boolean;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((value) => !value)}
        aria-label={t("emoji.open")}
        aria-expanded={open}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-40",
          open
            ? "border-[var(--f1-red)]/60 bg-[var(--f1-red)]/12 text-[var(--f1-accent)]"
            : "border-white/10 bg-white/[0.04] text-white/45 hover:border-white/30 hover:text-white",
        )}
      >
        <Smile className="h-4 w-4" />
      </button>

      {open ? (
        <div className="absolute bottom-full left-0 z-30 mb-2 max-h-[min(15rem,45vh)] w-[min(20rem,calc(100vw-3rem))] overflow-y-auto rounded-2xl border border-white/12 bg-[var(--f1-surface)] p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
          {GROUPS.map((group) => (
            <div key={group.key} className="mb-3 last:mb-0">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">
                {t(group.key)}
              </p>
              <div className="grid grid-cols-8 gap-0.5">
                {group.items.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => onPick(emoji)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-lg transition-colors hover:bg-white/10"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
