import { communitySection } from "@/lib/f1/community-nav";
import { type Lang, t as translate } from "@/lib/i18n-site/dict";

export function CommunitySectionHeader({
  id,
  lang,
}: {
  id: string;
  lang: Lang;
}) {
  const section = communitySection(id);

  return (
    <header className="mb-7">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
        {translate(lang, "community.title")}
      </p>
      <h1 className="mt-2.5 flex items-center gap-3 text-2xl font-black sm:text-4xl">
        <section.icon className="h-6 w-6 shrink-0 text-[var(--f1-red)] sm:h-7 sm:w-7" />
        {translate(lang, section.key)}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/45">
        {translate(lang, section.lead)}
      </p>
    </header>
  );
}
