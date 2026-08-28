"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
  hint?: string;
  color?: string;
};

type Props = {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
  placeholder?: string;
};

export function CustomSelect({
  options,
  value,
  onChange,
  label,
  className,
  placeholder = "—",
}: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value);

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

  useEffect(() => {
    if (open) {
      const index = options.findIndex((o) => o.value === value);
      setActive(index < 0 ? 0 : index);
    }
  }, [open, options, value]);

  const commit = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  const onButtonKeyDown = (event: React.KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      if (event.key === "ArrowDown") setActive((i) => (i + 1) % options.length);
      if (event.key === "ArrowUp")
        setActive((i) => (i - 1 + options.length) % options.length);
      if (event.key === "Enter" || event.key === " ") commit(options[active].value);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      {label ? (
        <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
          {label}
        </span>
      ) : null}

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKeyDown}
        className={cn(
          "group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-all duration-300",
          open
            ? "border-[var(--f1-red)]/70 bg-white/[0.07] shadow-[0_0_0_4px_rgba(225,6,0,0.12)]"
            : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]",
        )}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ background: selected?.color ?? "var(--f1-red)" }}
          />
          <span className="truncate font-medium text-white/90">
            {selected?.label ?? placeholder}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-white/50 transition-transform duration-300",
            open && "rotate-180 text-[var(--f1-red)]",
          )}
        />
      </button>

      {open ? (
        <div
          id={listId}
          role="listbox"
          className="animate-dropdown-in absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-72 overflow-y-auto rounded-xl border border-white/10 bg-[var(--f1-ink)]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActive(index)}
                onClick={() => commit(option.value)}
                style={{ animationDelay: `${index * 22}ms` }}
                className={cn(
                  "animate-slide-in-left flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  index === active ? "bg-white/[0.08]" : "hover:bg-white/[0.05]",
                  isSelected ? "text-white" : "text-white/70",
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-6 w-[3px] shrink-0 rounded-full"
                    style={{ background: option.color ?? "var(--f1-red)" }}
                  />
                  <span className="truncate">{option.label}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  {option.hint ? (
                    <span className="text-xs text-white/35">{option.hint}</span>
                  ) : null}
                  {isSelected ? (
                    <Check className="h-4 w-4 text-[var(--f1-red)]" />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
