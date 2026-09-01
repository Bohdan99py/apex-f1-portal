import Link from "next/link";
import { SEASON } from "@/lib/f1/data";
import { type DictKey, type Lang, t } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";

const LINKS: { path: string; key: DictKey }[] = [
  { path: "/news", key: "nav.news" },
  { path: "/standings", key: "nav.standings" },
  { path: "/calendar", key: "nav.calendar" },
  { path: "/teams", key: "nav.teams" },
  { path: "/community", key: "nav.community" },
];

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="relative mt-16 overflow-hidden sm:mt-24 border-t border-white/10 bg-[#08080c]">
      <div className="checkered absolute inset-x-0 top-0 h-2 opacity-20" />
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-[1.4fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-[var(--f1-red)]">
              <span className="checkered absolute inset-0 opacity-25" />
              <span className="relative font-black italic">F1</span>
            </span>
            <span className="text-sm font-black uppercase tracking-[0.22em]">
              {t(lang, "brand.name")}
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/45">
            {t(lang, "footer.about", { season: SEASON })}
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
            {t(lang, "footer.sections")}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  href={localePath(lang, link.path)}
                  className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <span className="h-px w-4 bg-[var(--f1-red)] transition-all group-hover:w-7" />
                  {t(lang, link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
            {t(lang, "footer.sources")}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            <li>{t(lang, "footer.sourceNews")}</li>
            <li>
              <a
                href="https://commons.wikimedia.org/"
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-white"
              >
                {t(lang, "footer.sourcePhotos")}
              </a>
            </li>
            <li>{t(lang, "footer.sourceAuth")}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/8 px-4 py-6 text-center text-xs text-white/30 sm:px-6">
        {t(lang, "footer.rights", { season: SEASON })}
      </div>
    </footer>
  );
}
