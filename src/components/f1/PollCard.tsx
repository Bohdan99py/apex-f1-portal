"use client";

import { Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { localePath } from "@/lib/i18n-site/path";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

export type PollOption = {
  id: string;
  label: string;
  sub?: string;
  color: string;
  media?: ReactNode;
};

type Props = {
  pollKey: string;
  kicker: string;
  title: string;
  meta?: string;
  icon: ReactNode;
  options: PollOption[];
};

export function PollCard({
  pollKey,
  kicker,
  title,
  meta,
  icon,
  options,
}: Props) {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, configured, canWrite } = useAuth();
  const [votes, setVotes] = useState<{ option_id: string; user_id: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data, error: loadError } = await supabase
      .from(TABLES.pollVotes)
      .select("option_id, user_id")
      .eq("poll_key", pollKey);

    if (loadError) {
      setError(`${t("poll.loadError")} (${loadError.message})`);
      setLoading(false);
      return;
    }
    setVotes(data ?? []);
    setError(null);
    setLoading(false);
  }, [supabase, pollKey, t]);

  useEffect(() => {
    void load();
  }, [load]);

  const total = votes.length;
  const myVote = user ? votes.find((row) => row.user_id === user.id) : undefined;

  const vote = async (optionId: string) => {
    if (!supabase || !user || !canWrite) return;
    setSaving(true);
    const { error: saveError } = await supabase
      .from(TABLES.pollVotes)
      .upsert(
        { poll_key: pollKey, option_id: optionId, user_id: user.id },
        { onConflict: "poll_key,user_id" },
      );
    setSaving(false);
    if (saveError) {
      setError(`${t("poll.saveError")} (${saveError.message})`);
      return;
    }
    setError(null);
    await load();
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4 sm:p-5">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--f1-accent)]">
            {icon}
            {kicker}
          </p>
          <h2 className="mt-2 text-lg font-black">{title}</h2>
          {meta ? <p className="mt-1 text-xs text-white/40">{meta}</p> : null}
        </div>
        <span className="rounded-full border border-white/12 px-3 py-1.5 font-mono text-xs text-white/55">
          {t("poll.total", { count: total })}
        </span>
      </header>

      <div className="space-y-2 p-4 sm:p-5">
        {loading ? (
          <p className="flex items-center gap-2 text-sm text-white/40">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t("common.loading")}
          </p>
        ) : (
          options.map((option) => {
            const count = votes.filter((row) => row.option_id === option.id).length;
            const share = total ? Math.round((count / total) * 100) : 0;
            const mine = myVote?.option_id === option.id;
            return (
              <button
                key={option.id}
                type="button"
                disabled={!user || !canWrite || saving}
                onClick={() => vote(option.id)}
                className={cn(
                  "relative flex w-full items-center gap-3 overflow-hidden rounded-xl border p-2.5 text-left transition-all duration-300",
                  mine
                    ? "border-[var(--f1-red)] bg-[var(--f1-red)]/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25",
                  (!user || !canWrite) && "cursor-not-allowed opacity-70",
                )}
              >
                <span
                  className="absolute inset-y-0 left-0 transition-all duration-700"
                  style={{
                    width: `${share}%`,
                    background: `linear-gradient(90deg, ${option.color}26, transparent)`,
                  }}
                />
                {option.media ? (
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                    {option.media}
                  </span>
                ) : (
                  <span
                    className="relative h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: option.color }}
                  />
                )}
                <span className="relative min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    {option.label}
                  </span>
                  {option.sub ? (
                    <span className="block truncate text-[11px] text-white/40">
                      {option.sub}
                    </span>
                  ) : null}
                </span>
                <span className="relative flex shrink-0 items-center gap-2">
                  {mine ? (
                    <Check className="h-4 w-4 text-[var(--f1-accent)]" />
                  ) : null}
                  <span className="font-mono text-sm font-bold">{share}%</span>
                  <span className="w-8 text-right font-mono text-[11px] text-white/35">
                    {count}
                  </span>
                </span>
              </button>
            );
          })
        )}
      </div>

      <footer className="border-t border-white/10 px-5 py-4">
        {!configured ? (
          <p className="text-xs text-amber-300/80">{t("supabase.missingShort")}</p>
        ) : !user ? (
          <p className="text-xs text-white/45">
            <Link
              href={localePath(lang, "/login")}
              className="font-semibold text-[var(--f1-accent)] hover:underline"
            >
              {t("nav.login")}
            </Link>{" "}
            — {t("poll.needAuth")}
          </p>
        ) : (
          <p className="text-xs text-white/40">
            {myVote ? t("poll.changeHint") : t("poll.voteHint")}
          </p>
        )}
        {error ? <p className="mt-2 text-xs text-red-400/90">{error}</p> : null}
      </footer>
    </section>
  );
}
