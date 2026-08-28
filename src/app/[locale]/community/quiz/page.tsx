import type { Metadata } from "next";
import { CommunitySectionHeader } from "@/components/f1/CommunitySectionHeader";
import { F1Quiz } from "@/components/f1/F1Quiz";
import { normalizeLang } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Formula 1 quiz | Apex",
  description:
    "Eighteen Formula 1 questions across three difficulty levels, built from real 2026 season data.",
};

export default async function CommunityQuizPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <CommunitySectionHeader id="quiz" lang={normalizeLang(locale)} />
      <F1Quiz />
    </>
  );
}
