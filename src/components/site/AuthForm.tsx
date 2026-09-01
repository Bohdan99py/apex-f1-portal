"use client";

import { Check, Loader2, LockKeyhole, Mail, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { RaceCar } from "@/components/f1/RaceCar";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { useLang } from "@/contexts/lang-context";
import { TEAMS } from "@/lib/f1/data";
import { localePath } from "@/lib/i18n-site/path";
import { getBrowserSupabase, getRemember, setRemember } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const supabase = getBrowserSupabase();
  const router = useRouter();
  const { lang, t } = useLang();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [team, setTeam] = useState(TEAMS[0].id);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [resending, setResending] = useState(false);
  const [remember, setRememberState] = useState(true);

  useEffect(() => {
    setRememberState(getRemember());
  }, []);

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

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setNeedsConfirm(false);

    if (!supabase) {
      setError(t("auth.notConfigured"));
      return;
    }

    setBusy(true);
    setRemember(remember);

    if (mode === "register") {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName || email.split("@")[0],
            username: (displayName || email.split("@")[0])
              .toLowerCase()
              .replace(/[^a-z0-9_]/g, ""),
            favorite_team: team,
          },
        },
      });
      setBusy(false);

      if (signUpError) {
        setError(`${t("auth.signUpFailed")} (${signUpError.message})`);
        return;
      }
      if (!data.session) {
        setNotice(t("auth.confirmEmail"));
        return;
      }
      router.push(localePath(lang, "/community"));
      router.refresh();
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setBusy(false);

    if (signInError) {
      // Загальний текст ховав справжню причину: найчастіше це непідтверджена пошта
      // або невірний пароль. Показуємо і те, і те.
      const raw = signInError.message.toLowerCase();
      const unconfirmed =
        raw.includes("not confirmed") || raw.includes("email not confirmed");
      setNeedsConfirm(unconfirmed);
      setError(
        `${t(unconfirmed ? "auth.notConfirmed" : "auth.loginFailed")} (${signInError.message})`,
      );
      return;
    }
    router.push(localePath(lang, "/community"));
    router.refresh();
  };

  return (
    <div className="mx-auto grid grid-cols-1 max-w-5xl gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
      <div className="hidden lg:block">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-6 sm:p-8">
          <span className="animate-light-sweep pointer-events-none absolute -inset-y-10 left-0 w-28 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
            {t("auth.sideKicker")}
          </p>
          <h2 className="text-balance mt-3 text-2xl font-black leading-tight sm:text-3xl">
            {t("auth.sideTitle")}
          </h2>
          <div className="animate-car-drive-in mt-10">
            <RaceCar idSuffix="auth" />
          </div>
          <div className="asphalt mt-1 h-[6px] w-full animate-track-scroll rounded-full bg-white/10" />
        </div>
      </div>

      <form
        onSubmit={submit}
        className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
      >
        <h1 className="text-2xl font-black">
          {mode === "login" ? t("auth.loginTitle") : t("auth.registerTitle")}
        </h1>
        <p className="mt-2 text-sm text-white/45">
          {mode === "login" ? t("auth.loginLead") : t("auth.registerLead")}
        </p>

        <div className="mt-6 space-y-4">
          {mode === "register" ? (
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                {t("auth.name")}
              </span>
              <span className="relative block">
                <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                <input
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  maxLength={40}
                  placeholder={t("auth.namePlaceholder")}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-white/25 focus:border-[var(--f1-red)]/60"
                />
              </span>
            </label>
          ) : null}

          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              {t("auth.email")}
            </span>
            <span className="relative block">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="racer@example.com"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-white/25 focus:border-[var(--f1-red)]/60"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              {t("auth.password")}
            </span>
            <span className="relative block">
              <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={t("auth.passwordHint")}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-white/25 focus:border-[var(--f1-red)]/60"
              />
            </span>
          </label>

          {mode === "register" ? (
            <CustomSelect
              label={t("auth.team")}
              options={teamOptions}
              value={team}
              onChange={setTeam}
            />
          ) : null}
        </div>

        {error ? (
          <p className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => setRememberState((value) => !value)}
          className="mt-4 flex w-full items-center gap-3 text-left text-sm text-white/60 transition-colors hover:text-white/85"
        >
          <span
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
              remember
                ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white"
                : "border-white/25",
            )}
          >
            {remember ? <Check className="h-3.5 w-3.5" /> : null}
          </span>
          <span>
            {t("auth.remember")}
            <span className="mt-0.5 block text-[11px] text-white/35">
              {t("auth.rememberHint")}
            </span>
          </span>
        </button>

        {needsConfirm ? (
          <button
            type="button"
            disabled={resending || !email}
            onClick={async () => {
              if (!supabase || !email) return;
              setResending(true);
              const { error: resendError } = await supabase.auth.resend({
                type: "signup",
                email,
              });
              setResending(false);
              if (resendError) {
                setError(`${t("auth.resendFailed")} (${resendError.message})`);
                return;
              }
              setError(null);
              setNeedsConfirm(false);
              setNotice(t("auth.resendDone"));
            }}
            className="mt-3 w-full rounded-xl border border-white/15 py-2.5 text-sm font-semibold text-white/75 transition-colors hover:border-[var(--f1-red)] hover:text-white disabled:opacity-50"
          >
            {resending ? t("common.loading") : t("auth.resend")}
          </button>
        ) : null}
        {notice ? (
          <p className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-sm text-emerald-300">
            {notice}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--f1-red)] py-3 text-sm font-bold shadow-lg shadow-[var(--f1-red)]/25 transition-transform enabled:hover:scale-[1.02] disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {mode === "login" ? t("auth.submitLogin") : t("auth.submitRegister")}
        </button>

        <p className="mt-5 text-center text-sm text-white/45">
          {mode === "login" ? (
            <>
              {t("auth.noAccount")}{" "}
              <Link
                href={localePath(lang, "/register")}
                className="font-semibold text-[var(--f1-accent)] hover:underline"
              >
                {t("nav.register")}
              </Link>
            </>
          ) : (
            <>
              {t("auth.hasAccount")}{" "}
              <Link
                href={localePath(lang, "/login")}
                className="font-semibold text-[var(--f1-accent)] hover:underline"
              >
                {t("nav.login")}
              </Link>
            </>
          )}
        </p>
      </form>
    </div>
  );
}
