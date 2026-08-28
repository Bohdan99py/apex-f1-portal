"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[0.8rem] font-medium text-white/85">{label}</span>
        {hint ? (
          <span className="font-mono text-[0.7rem] text-white/35">{hint}</span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const swatch = value.startsWith("#") ? value : "#ffffff";
  return (
    <Field label={label}>
      <div className="flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] p-1.5">
        <input
          type="color"
          aria-label={label}
          value={swatch}
          onChange={(event) => onChange(event.target.value)}
          className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent p-0"
        />
        <input
          type="text"
          aria-label={label}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
          className="w-full bg-transparent font-mono text-[0.76rem] text-white/80 outline-none"
        />
      </div>
    </Field>
  );
}

export function RangeField({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <Field label={label} hint={`${Math.round(value * 100) / 100}${suffix}`}>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full cursor-pointer accent-[var(--f1-red)]"
      />
    </Field>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <Field label={label}>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[0.75rem] transition-colors",
              option.value === value
                ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white"
                : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </Field>
  );
}

export function ToggleField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-2.5 text-left text-[0.8rem] text-white/85"
    >
      <span>{label}</span>
      <span
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors",
          value ? "bg-[var(--f1-red)]" : "bg-white/20",
        )}
      >
        <span
          className="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all"
          style={{ left: value ? "1.125rem" : "0.125rem" }}
        />
      </span>
    </button>
  );
}

export function TextInput({
  value,
  placeholder,
  onChange,
  ariaLabel,
}: {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
}) {
  return (
    <input
      type="text"
      value={value}
      aria-label={ariaLabel}
      placeholder={placeholder}
      spellCheck={false}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded border border-white/12 bg-white/[0.03] px-2.5 py-2 font-mono text-[0.72rem] text-white/80 outline-none transition-colors placeholder:text-white/25 focus:border-[var(--f1-red)]"
    />
  );
}
