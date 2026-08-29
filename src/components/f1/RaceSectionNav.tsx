"use client";

export type RaceSection = { id: string; label: string };

export function RaceSectionNav({ items }: { items: RaceSection[] }) {
  if (items.length < 2) return null;

  return (
    <nav className="sticky top-[var(--header-h)] z-20 -mx-4 mt-5 flex gap-2 overflow-x-auto border-b border-white/[0.07] bg-[var(--f1-carbon)]/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="inline-flex shrink-0 items-center rounded-full border border-white/12 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/55 transition-colors hover:border-[var(--f1-red)]/60 hover:text-white"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
