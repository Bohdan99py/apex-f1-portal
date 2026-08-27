import type { Lang } from "@/lib/i18n-site/dict";

const INTL_LOCALE: Record<Lang, string> = { uk: "uk-UA", en: "en-GB" };

export function formatDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function formatDateShort(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[lang], {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function timeAgo(iso: string, lang: Lang, now = Date.now()): string {
  const rtf = new Intl.RelativeTimeFormat(INTL_LOCALE[lang], { numeric: "auto" });
  const seconds = Math.round((new Date(iso).getTime() - now) / 1000);
  const abs = Math.abs(seconds);

  if (abs < 60) return rtf.format(Math.round(seconds / 60) || 0, "minute");
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), "minute");
  if (abs < 86_400) return rtf.format(Math.round(seconds / 3600), "hour");
  if (abs < 604_800) return rtf.format(Math.round(seconds / 86_400), "day");
  return formatDate(iso, lang);
}

export function formatRaceRange(start: string, end: string, lang: Lang): string {
  const from = new Date(start);
  const to = new Date(end);
  const monthFrom = from.getUTCMonth();
  const monthTo = to.getUTCMonth();
  const month = new Intl.DateTimeFormat(INTL_LOCALE[lang], {
    month: "long",
    timeZone: "UTC",
  });

  if (monthFrom === monthTo) {
    return `${from.getUTCDate()}–${to.getUTCDate()} ${month.format(to)}`;
  }
  return `${from.getUTCDate()} ${month.format(from)} – ${to.getUTCDate()} ${month.format(to)}`;
}
