import type { Metadata } from "next";
import { ProfilePanel } from "@/components/site/ProfilePanel";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Profile | Apex",
  description: "Fan account settings and comment history.",
};

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "profile.kicker")}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "profile.title")}
        </h1>
      </header>

      <ProfilePanel />
    </div>
  );
}
