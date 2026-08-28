import type { Metadata } from "next";
import { ChatSection } from "@/components/f1/ChatSection";
import { CommunitySectionHeader } from "@/components/f1/CommunitySectionHeader";
import { normalizeLang } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Paddock chat | Apex",
  description:
    "Live Formula 1 chat split into topics: the current weekend, favourite drivers, predictions and 2026 tech.",
};

export default async function CommunityChatPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <CommunitySectionHeader id="chat" lang={normalizeLang(locale)} />
      <ChatSection />
    </>
  );
}
