"use client";

import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { NewsComments } from "@/components/f1/NewsComments";
import { NewsReactions } from "@/components/f1/NewsReactions";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/contexts/lang-context";
import { formatDate, timeAgo } from "@/lib/f1/format";
import type { NewsItem } from "@/lib/f1/types";

type Props = {
  item: NewsItem | null;
  onClose: () => void;
};

export function NewsModal({ item, onClose }: Props) {
  const { lang, t } = useLang();

  return (
    <Modal open={Boolean(item)} onClose={onClose} labelledBy="news-modal-title">
      {item ? (
        <>
          <div className="relative h-56 w-full overflow-hidden sm:h-72">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--f1-surface)] via-[var(--f1-surface)]/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2
                id="news-modal-title"
                className="text-balance mt-3 text-2xl font-black leading-tight sm:text-3xl"
              >
                {item.title}
              </h2>
            </div>
          </div>

          <div className="px-6 py-6 sm:px-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/40">
              <span>{item.source}</span>
              <span className="h-1 w-1 rounded-full bg-white/25" />
              {item.approxDate ? (
                <span className="uppercase tracking-[0.14em] text-[#ff8a80]">
                  {t("news.fresh")}
                </span>
              ) : (
                <>
                  <span>{formatDate(item.publishedAt, lang)}</span>
                  <span className="h-1 w-1 rounded-full bg-white/25" />
                  <span>{timeAgo(item.publishedAt, lang)}</span>
                </>
              )}
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-white/75">
              {item.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <NewsReactions newsKey={item.id} />
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:border-[var(--f1-red)]/60 hover:text-white"
              >
                {t("news.readSource")}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <NewsComments item={item} />
        </>
      ) : null}
    </Modal>
  );
}
