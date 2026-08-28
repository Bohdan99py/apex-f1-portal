import { MessagesSquare, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import { CommunityBoard } from "@/components/f1/CommunityBoard";
import { TEAMS } from "@/lib/f1/data";
import { normalizeLang, t } from "@/lib/i18n-site/dict";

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
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-[calc(var(--header-h)+3rem)] sm:px-6">
      <header className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--f1-accent)]">
          {t(lang, "community.kicker")}
        </p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">
          {t(lang, "community.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/45">
          {t(lang, "community.lead")}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_0.9fr] lg:items-start">
        <CommunityBoard />

        <aside className="space-y-4">
          {rules.map((rule, index) => (
            <div
              key={rule.title}
              style={{ animationDelay: `${index * 80}ms` }}
              className="animate-rise-in rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <rule.icon className="h-5 w-5 text-[var(--f1-red)]" />
              <h2 className="mt-3 text-sm font-bold">{rule.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/45">
                {rule.text}
              </p>
            </div>
          ))}

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-sm font-bold">
              {t(lang, "community.whoSupports")}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {TEAMS.map((team) => (
                <li
                  key={team.id}
                  className="rounded-full border px-3 py-1 text-xs"
                  style={{
                    borderColor: `${team.color}55`,
                    color: team.color,
                    background: `${team.color}12`,
                  }}
                >
                  {team.name}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
