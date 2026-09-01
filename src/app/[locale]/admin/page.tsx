import type { Metadata } from "next";
import { AdminPanel } from "@/components/site/AdminPanel";
import { ResultsEditor } from "@/components/site/ResultsEditor";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const metadata: Metadata = {
  title: "Moderation | Apex",
  description: "Moderation tools for the admin role.",
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">
          {t(lang, "admin.kicker")}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "admin.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "admin.lead")}
        </p>
      </header>

      <div className="space-y-8">
        <ResultsEditor />
        <AdminPanel />
      </div>
    </div>
  );
}
