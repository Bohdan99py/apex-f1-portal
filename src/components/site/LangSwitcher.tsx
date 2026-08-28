"use client";

import { Check, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import { LANG_LABELS, LANGS } from "@/lib/i18n-site/dict";
import { localePath, stripLocale } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

export function LangSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const basePath = stripLocale(pathname ?? "/");

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", compact && "w-full")}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-sm transition-colors hover:border-[var(--f1-red)]/60",
          compact && "w-full justify-center",
        )}
      >
        <Globe className="h-4 w-4 text-white/55" />
        <span className="font-semibold">{LANG_LABELS[lang].short}</span>
      </button>

      {open ? (
        <div
          role="listbox"
          className={cn(
            "animate-dropdown-in absolute z-50 rounded-xl border border-white/10 bg-[var(--f1-ink)]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl",
            // У бічній панелі кнопка стоїть біля нижнього краю екрана,
            // тому список розкривається вгору й на всю ширину панелі.
            compact
              ? "inset-x-0 bottom-[calc(100%+8px)]"
              : "right-0 top-[calc(100%+8px)] w-44",
          )}
        >
          {LANGS.map((option, index) => (
            <Link
              key={option}
              href={localePath(option, basePath)}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${index * 30}ms` }}
              className={cn(
                "animate-slide-in-left flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-white/[0.06]",
                option === lang ? "text-white" : "text-white/65",
              )}
            >
              <span className="flex items-center gap-2.5">
                <span>{LANG_LABELS[option].flag}</span>
                {LANG_LABELS[option].full}
              </span>
              {option === lang ? (
                <Check className="h-4 w-4 text-[var(--f1-red)]" />
              ) : null}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
