import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DriverProfile } from "@/components/f1/DriverProfile";
import { DRIVERS, SEASON, teamById } from "@/lib/f1/data";
import { loc } from "@/lib/f1/types";
import { LANGS, normalizeLang } from "@/lib/i18n-site/dict";

export function generateStaticParams() {
  return LANGS.flatMap((locale) =>
    DRIVERS.map((driver) => ({ locale, driver: driver.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; driver: string }>;
}): Promise<Metadata> {
  const { locale, driver: driverId } = await params;
  const lang = normalizeLang(locale);
  const driver = DRIVERS.find((item) => item.id === driverId);
  if (!driver) return { title: `Formula 1 ${SEASON} | Apex` };

  const team = teamById(driver.teamId);
  return {
    title: `${loc(driver.name, lang)} | Apex`,
    description: `${loc(driver.name, lang)}, ${team?.name}: очки, перемоги, подіуми, результати по етапах сезону ${SEASON} і біографія.`,
  };
}

export default async function DriverPage({
  params,
}: {
  params: Promise<{ locale: string; driver: string }>;
}) {
  const { locale, driver } = await params;
  if (!DRIVERS.some((item) => item.id === driver)) notFound();

  return <DriverProfile driverId={driver} lang={normalizeLang(locale)} />;
}
