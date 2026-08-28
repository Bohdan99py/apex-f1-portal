import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RaceReport } from "@/components/f1/RaceReport";
import { CALENDAR, SEASON } from "@/lib/f1/data";
import { loc } from "@/lib/f1/types";
import { LANGS, normalizeLang } from "@/lib/i18n-site/dict";

export function generateStaticParams() {
  return LANGS.flatMap((locale) =>
    CALENDAR.map((race) => ({ locale, round: String(race.round) })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; round: string }>;
}): Promise<Metadata> {
  const { locale, round } = await params;
  const lang = normalizeLang(locale);
  const race = CALENDAR.find((item) => item.round === Number(round));
  if (!race) return { title: `Formula 1 ${SEASON} | Apex` };

  return {
    title: `${loc(race.gp, lang)} ${SEASON} | Apex`,
    description: `${loc(race.circuit, lang)}, ${loc(race.city, lang)} — розклад сесій, класифікація, поул, найшвидше коло і відео етапу.`,
  };
}

export default async function RacePage({
  params,
}: {
  params: Promise<{ locale: string; round: string }>;
}) {
  const { round } = await params;
  const value = Number(round);
  if (!CALENDAR.some((race) => race.round === value)) notFound();

  return <RaceReport round={value} />;
}
