import type { Metadata } from "next";
import { CommunitySectionHeader } from "@/components/f1/CommunitySectionHeader";
import { PollBoard } from "@/components/f1/PollBoard";
import { normalizeLang } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Race predictions | Apex",
  description:
    "Vote for the next Grand Prix winner, the 2026 champion and the best circuit on the calendar.",
};

export default async function CommunityPredictionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <CommunitySectionHeader id="predictions" lang={normalizeLang(locale)} />
      <PollBoard />
    </>
  );
}
