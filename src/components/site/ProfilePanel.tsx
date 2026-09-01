"use client";

import {
  ArrowUpRight,
  ExternalLink,
  Loader2,
  LogOut,
  Save,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AchievementsBoard } from "@/components/f1/AchievementsBoard";
import { FanSummary } from "@/components/f1/FanSummary";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { displayNameOf, useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, normalizeTeamId, TEAMS, teamById } from "@/lib/f1/data";
import { timeAgo } from "@/lib/f1/format";
import { loc } from "@/lib/f1/types";
import type { DictKey } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

type OwnComment = {
  id: string;
  body: string;
  created_at: string;
  news_title: string | null;
  news_url: string | null;
};

export function ProfilePanel() {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, profile, ready, configured, role, refreshProfile, signOut } =
    useAuth();
  const [name, setName] = useState("");
  const [team, setTeam] = useState(TEAMS[0].id);
  const [driver, setDriver] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [comments, setComments] = useState<OwnComment[]>([]);

  const teamOptions: SelectOption[] = useMemo(
    () =>
      TEAMS.map((item) => ({
        value: item.id,
        label: item.name,
        hint: String(item.points),
        color: item.color,
      })),
    [],
  );

  const driverSupported = Boolean(profile && "favorite_driver" in profile);

  const driverOptions: SelectOption[] = useMemo(
    () => [
      { value: "", label: t("profile.noDriver") },
      ...DRIVERS.filter((item) => !item.reserve).map((item) => ({
        value: item.id,
        label: `${item.flag} ${loc(item.name, lang)}`,
        hint: teamById(item.teamId)?.name,
        color: teamById(item.teamId)?.color,
      })),
    ],
    [lang, t],
  );

  useEffect(() => {
    if (!profile) return;
    setName(profile.display_name ?? "");
    setTeam(normalizeTeamId(profile.favorite_team));
    setDriver(profile.favorite_driver ?? "");
    setBio(profile.bio ?? "");
  }, [profile]);

  useEffect(() => {
    if (!supabase || !user) return;
    supabase
      .from(TABLES.comments)
      .select("id, body, created_at, news_title, news_url")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data }) => setComments((data ?? []) as OwnComment[]));
  }, [supabase, user]);

  if (!ready) {
    return (
      <div className="flex items-center gap-2 text-sm text-white/40">
        <Loader2 className="h-4 w-4 animate-spin" /> {t("common.loading")}
      </div>
    );
  }

  if (!configured) {
    return (
      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-5 sm:p-6 text-sm text-amber-200/80">
        {t("supabase.missing")}
      </p>
    );
  }

  if (!user) {
    return (
      <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 text-sm text-white/60">
        {t("profile.needAuth")}{" "}
        <Link
          href={localePath(lang, "/login")}
          className="font-semibold text-[var(--f1-accent)] hover:underline"
        >
          {t("nav.login")}
        </Link>
      </p>
    );
  }

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) return;
    setSaving(true);
    const { error: saveError } = await supabase
      .from(TABLES.profiles)
      .update({
        display_name: name.trim() || displayNameOf(profile, user),
        favorite_team: team,
        ...(driverSupported ? { favorite_driver: driver || null } : {}),
        bio: bio.trim() || null,
      })
      .eq("id", user.id);
    if (saveError) {
      setSaving(false);
      setError(`${t("profile.saveError")} (${saveError.message})`);
      return;
    }
    setError(null);
    await refreshProfile();
    setSaving(false);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const roleKey = `role.${role}` as DictKey;

  return (
    <div className="space-y-8">
      <FanSummary />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <form
          onSubmit={save}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--f1-red)] to-[var(--f1-red-deep)] text-xl font-black">
              {displayNameOf(profile, user).slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-black">
                {displayNameOf(profile, user)}
              </p>
              <p className="truncate text-xs text-white/40">{user.email}</p>
            </div>
          </div>

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 px-3 py-1 text-xs text-white/60">
            {role === "admin" ? (
              <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
            ) : null}
            {t("profile.role")}: {t(roleKey)}
          </p>

          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                {t("auth.name")}
              </span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={40}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--f1-red)]/60"
              />
            </label>

            <CustomSelect
              label={t("profile.favoriteTeam")}
              options={teamOptions}
              value={team}
              onChange={setTeam}
            />

            {driverSupported ? (
              <CustomSelect
                label={t("profile.favoriteDriver")}
                options={driverOptions}
                value={driver}
                onChange={setDriver}
              />
            ) : role === "admin" ? (
              <p className="rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-3 text-[11px] leading-relaxed text-amber-200/70">
                {t("profile.driverSetup")}
              </p>
            ) : null}

            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                {t("profile.about")}
              </span>
              <textarea
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                rows={3}
                maxLength={280}
                placeholder={t("profile.aboutPlaceholder")}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-white/25 focus:border-[var(--f1-red)]/60"
              />
            </label>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--f1-red)] px-5 py-2.5 text-sm font-semibold transition-transform enabled:hover:scale-105 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {t("common.save")}
            </button>
            <button
              type="button"
              onClick={() => signOut()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/70 transition-colors hover:border-white/35 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              {t("nav.logout")}
            </button>
            {saved ? (
              <span className="text-sm text-emerald-400">
                {t("common.saved")}
              </span>
            ) : null}
          </div>
          {error ? (
            <p className="mt-3 text-sm text-red-400/90">{error}</p>
          ) : null}
        </form>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">
            {t("profile.myComments")}
          </h2>
          {!comments.length ? (
            <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 text-sm text-white/45">
              {t("profile.noComments")}
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {comments.map((comment, index) => (
                <li
                  key={comment.id}
                  style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
                  className="animate-rise-in rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25"
                >
                  {comment.news_url ? (
                    <Link
                      href={`${localePath(lang, "/news")}?item=${encodeURIComponent(comment.news_url)}`}
                      prefetch={false}
                      className="group block p-4"
                    >
                      <span className="flex items-center gap-2 text-xs text-white/35">
                        {timeAgo(comment.created_at, lang)}
                        <span className="inline-flex items-center gap-1 text-[var(--f1-accent)] opacity-0 transition-opacity group-hover:opacity-100">
                          {t("profile.openNews")}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </span>
                      <span className="mt-1 line-clamp-1 block text-sm font-semibold text-white/80 transition-colors group-hover:text-[var(--f1-accent)]">
                        {comment.news_title ?? t("profile.newsGone")}
                      </span>
                      <span className="mt-2 block whitespace-pre-wrap text-sm text-white/60">
                        {comment.body}
                      </span>
                    </Link>
                  ) : (
                    <div className="p-4">
                      <p className="text-xs text-white/35">
                        {timeAgo(comment.created_at, lang)}
                      </p>
                      {comment.news_title ? (
                        <p className="mt-1 line-clamp-1 text-sm font-semibold text-white/80">
                          {comment.news_title}
                        </p>
                      ) : null}
                      <p className="mt-2 whitespace-pre-wrap text-sm text-white/60">
                        {comment.body}
                      </p>
                    </div>
                  )}
                  {comment.news_url ? (
                    <a
                      href={comment.news_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mx-4 mb-3 inline-flex items-center gap-1.5 text-[11px] text-white/30 transition-colors hover:text-white/70"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {t("profile.openSource")}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">
              {t("ach.title")}
            </h2>
            <div className="mt-4">
              <AchievementsBoard compact />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
