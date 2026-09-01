"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, driverImage, teamById } from "@/lib/f1/data";
import { driverInfo } from "@/lib/f1/driver-info";
import { DRIVER_PHOTOS } from "@/lib/f1/media";
import { type Driver, loc } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";

export function DriverModal({
  driver,
  onClose,
}: {
  driver: Driver | null;
  onClose: () => void;
}) {
  const { lang, t } = useLang();
  const team = driver ? teamById(driver.teamId) : undefined;
  const info = driver ? driverInfo(driver.id) : undefined;
  const credit = driver ? DRIVER_PHOTOS[driver.id] : undefined;
  const mate = driver
    ? DRIVERS.find(
        (item) => item.teamId === driver.teamId && item.id !== driver.id,
      )
    : undefined;

  return (
    <Modal open={Boolean(driver)} onClose={onClose}>
      {driver ? (
        <div>
          <div className="relative h-64 w-full overflow-hidden sm:h-80">
            <PhotoSlot
              imageKey={`driver:${driver.id}`}
              src={driverImage(driver.id)}
              alt={loc(driver.name, lang)}
              sizes="768px"
              color={team?.color ?? "var(--f1-red)"}
              badge={driver.shortName}
              className="object-[50%_20%]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 35%, var(--f1-surface) 97%)",
              }}
            />
            <span
              className="absolute right-5 top-5 font-mono text-4xl font-black opacity-40 sm:text-6xl"
              style={{ color: team?.color ?? "var(--f1-red)" }}
            >
              {driver.number}
            </span>
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/55">
                {team?.name} · {loc(driver.country, lang)}
              </p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                {driver.flag} {loc(driver.name, lang)}
              </h2>
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: t("driver.position"), value: `P${driver.position}` },
                { label: t("common.points"), value: String(driver.points) },
                {
                  label: t("driver.born"),
                  value: info ? String(info.born) : "—",
                },
                {
                  label: t("driver.debut"),
                  value: info ? String(info.debut) : "—",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-lg font-black">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {info ? (
              <>
                <p className="text-sm leading-relaxed text-white/70">
                  {loc(info.history, lang)}
                </p>

                <div>
                  <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--f1-accent)]" />
                    {t("driver.facts")}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {info.facts.map((fact) => (
                      <li
                        key={loc(fact, "en")}
                        className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm leading-relaxed text-white/60"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: team?.color ?? "var(--f1-red)" }}
                        />
                        {loc(fact, lang)}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}

            <Link
              href={localePath(lang, `/drivers/${driver.id}`)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/75 transition-colors hover:border-[var(--f1-red)] hover:text-white"
            >
              {t("driver.fullProfile")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            {mate ? (
              <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/50">
                {t("driver.teammate")}:{" "}
                <span className="font-semibold text-white/80">
                  {mate.flag} {loc(mate.name, lang)}
                </span>{" "}
                <span className="font-mono text-white/40">
                  ({mate.points} {t("common.points")})
                </span>
              </p>
            ) : null}

            {credit ? (
              <p className="text-[11px] text-white/30">
                {t("common.photo")}: {credit.author} · {credit.license} ·{" "}
                <a
                  href={credit.page}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-white/60"
                >
                  Wikimedia Commons
                </a>
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
