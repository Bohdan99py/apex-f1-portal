import type { Metadata } from "next";
import { NewsFeed } from "@/components/f1/NewsFeed";
import { getNews, newsTopics } from "@/lib/f1/news";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Formula 1 news | Apex",
  description:
    "Live Formula 1 news from Sky Sports, Formula1.com, Motorsport.com, Autosport and RaceFans with reactions and fan comments.",
};

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);
  const news = await getNews(48);
  const topics = newsTopics(news);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <header className="mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "news.kicker")}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "news.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/45">
          {t(lang, "news.lead")}
        </p>
      </header>

      <NewsFeed items={news} topics={topics} />
    </div>
  );
}
