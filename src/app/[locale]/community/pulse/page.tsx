import type { Metadata } from "next";
import { CommunityPulse } from "@/components/f1/CommunityPulse";
import { CommunitySectionHeader } from "@/components/f1/CommunitySectionHeader";
import { normalizeLang } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Community pulse | Apex",
  description:
    "Who supports whom: the split of favourite teams among Apex fans, and who joined recently.",
};

export default async function CommunityPulsePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <CommunitySectionHeader id="pulse" lang={normalizeLang(locale)} />
      <CommunityPulse />
    </>
  );
}
