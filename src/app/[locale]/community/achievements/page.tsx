import type { Metadata } from "next";
import { AchievementsBoard } from "@/components/f1/AchievementsBoard";
import { CommunitySectionHeader } from "@/components/f1/CommunitySectionHeader";
import { normalizeLang } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Fan achievements | Apex",
  description:
    "Fan achievements and levels counted from real activity: comments, chat, likes and votes.",
};

export default async function CommunityAchievementsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <CommunitySectionHeader id="achievements" lang={normalizeLang(locale)} />
      <AchievementsBoard />
    </>
  );
}
