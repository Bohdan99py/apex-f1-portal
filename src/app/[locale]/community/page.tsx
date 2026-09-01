import { ArrowRight, MessagesSquare, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { COMMUNITY_SECTIONS } from "@/lib/f1/community-nav";
import { TEAMS } from "@/lib/f1/data";
import { TEAM_LINKS } from "@/lib/f1/team-links";
import { normalizeLang, t } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";

export const metadata: Metadata = {
  title: "Fan community | Apex",
  description:
    "Live chat, race predictions and community stats for Formula 1 fans, in real time.",
};

export default async function CommunityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLang(locale);

  const rules = [
    {
      icon: Users,
      title: t(lang, "community.rule1Title"),
      text: t(lang, "community.rule1Text"),
    },
    {
      icon: ShieldCheck,
      title: t(lang, "community.rule2Title"),
      text: t(lang, "community.rule2Text"),
    },
    {
      icon: MessagesSquare,
      title: t(lang, "community.rule3Title"),
      text: t(lang, "community.rule3Text"),
    },
  ];

  return (
    <div>
      <header className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "community.kicker")}
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          {t(lang, "community.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/45">
          {t(lang, "community.lead")}
        </p>
      </header>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_SECTIONS.map((section, index) => (
          <li
            key={section.id}
            style={{ animationDelay: `${index * 55}ms` }}
            className="animate-rise-in"
          >
            <Link
              href={localePath(lang, section.path)}
              prefetch={false}
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--f1-red)]/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--f1-red)]/12 text-[var(--f1-red)]">
                <section.icon className="h-5 w-5" />
              </span>
              <span className="mt-4 text-lg font-black">
                {t(lang, section.key)}
              </span>
              <span className="mt-1.5 flex-1 text-sm leading-relaxed text-white/45">
                {t(lang, section.lead)}
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/35 transition-colors group-hover:text-white">
                {t(lang, "community.open")}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-10">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
          {t(lang, "community.rules")}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {rules.map((rule) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <rule.icon className="h-5 w-5 text-[var(--f1-red)]" />
              <h3 className="mt-3 text-sm font-bold">{rule.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/45">
                {rule.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="text-sm font-bold">
          {t(lang, "community.whoSupports")}
        </h2>
        <p className="mt-1 text-xs text-white/35">
          {t(lang, "pulse.storeHint")}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {TEAMS.map((team) => (
            <li key={team.id}>
              <a
                href={TEAM_LINKS[team.id]?.store ?? "#"}
                target="_blank"
                rel="noreferrer noopener"
                className="block rounded-full border px-3 py-1 text-xs transition-transform hover:-translate-y-0.5"
                style={{
                  borderColor: `${team.color}55`,
                  color: team.color,
                  background: `${team.color}12`,
                }}
              >
                {team.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
