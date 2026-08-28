"use client";

import { Check, RotateCcw, Undo2, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  ColorField,
  RangeField,
  SelectField,
  TextInput,
  ToggleField,
} from "@/components/lab/controls";
import { useLang } from "@/contexts/lang-context";
import {
  CALENDAR,
  DRIVERS,
  driverImage,
  TEAMS,
  teamById,
  teamImage,
} from "@/lib/f1/data";
import { highlightUrl, raceHighlights } from "@/lib/f1/results";
import { loc } from "@/lib/f1/types";
import type { DictKey } from "@/lib/i18n-site/dict";
import { useLab } from "@/lib/lab/client";
import {
  LAB_PRESETS,
  type LabButtonShape,
  type LabFont,
  type LabSkin,
} from "@/lib/lab/config";
import { cn } from "@/lib/utils";

type TabId = "colors" | "ui" | "motion" | "videos" | "photos" | "presets";

const TABS: { id: TabId; key: DictKey }[] = [
  { id: "colors", key: "lab.tabColors" },
  { id: "ui", key: "lab.tabUi" },
  { id: "motion", key: "lab.tabMotion" },
  { id: "videos", key: "lab.tabVideos" },
  { id: "photos", key: "lab.tabPhotos" },
  { id: "presets", key: "lab.tabPresets" },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="border-b border-white/8 pb-2 font-mono text-[0.66rem] uppercase tracking-[0.22em] text-white/35">
      {children}
    </p>
  );
}

export function LabPanel() {
  const lab = useLab();
  const { lang, t } = useLang();
  const [tab, setTab] = useState<TabId>("colors");
  const [videoFilter, setVideoFilter] = useState("");
  const [photoFilter, setPhotoFilter] = useState("");
  const { config } = lab;

  const videoRows = useMemo(() => {
    const query = videoFilter.trim().toLowerCase();
    return CALENDAR.flatMap((race) =>
      raceHighlights(race.round, lang).map((highlight) => ({
        race,
        highlight,
        fallback: highlightUrl(highlight),
      })),
    ).filter(({ race, highlight }) => {
      if (!query) return true;
      const haystack = [
        String(race.round),
        loc(race.gp, lang),
        loc(race.country, lang),
        loc(highlight.title, lang),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [videoFilter, lang]);

  const photoRows = useMemo(() => {
    const query = photoFilter.trim().toLowerCase();
    const rows = [
      ...TEAMS.map((team) => ({
        key: `team:${team.id}`,
        group: "teams" as const,
        name: `${team.name} · ${team.carModel}`,
        color: team.color,
        fallback: teamImage(team.id),
      })),
      ...DRIVERS.map((driver) => ({
        key: `driver:${driver.id}`,
        group: "drivers" as const,
        name: `${loc(driver.name, lang)} · #${driver.number}`,
        color: teamById(driver.teamId)?.color ?? "var(--f1-red)",
        fallback: driverImage(driver.id),
      })),
    ];
    if (!query) return rows;
    return rows.filter((row) => row.name.toLowerCase().includes(query));
  }, [photoFilter, lang]);

  const overridden = Object.keys(config.videos).length;
  const photosOverridden = Object.keys(config.images).length;

  return (
    <aside className="animate-slide-in-right fixed inset-y-0 right-0 z-[130] flex w-full max-w-[420px] flex-col border-l border-white/12 bg-[var(--f1-surface)] shadow-2xl">
      <header className="flex items-start justify-between gap-3 border-b border-white/12 px-4 py-3.5">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-white/40">
            {t("lab.title")}
          </p>
          <p className="mt-1.5 text-[0.74rem] leading-snug text-white/45">
            {t("lab.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => lab.setOpen(false)}
          aria-label={t("common.close")}
          className="rounded border border-white/15 p-1.5 text-white/55 transition-colors hover:border-[var(--f1-red)] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </header>

      <nav className="flex overflow-x-auto border-b border-white/12">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "flex-1 shrink-0 border-b-2 px-2 py-2.5 text-[0.7rem] font-medium transition-colors",
              tab === item.id
                ? "border-[var(--f1-red)] text-white"
                : "border-transparent text-white/45 hover:text-white/80",
            )}
          >
            {t(item.key)}
          </button>
        ))}
      </nav>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {tab === "colors" ? (
          <>
            <SectionLabel>{t("lab.sectionAccents")}</SectionLabel>
            <ColorField
              label={t("lab.colorRed")}
              value={config.theme.red}
              onChange={(red) => lab.patchTheme({ red })}
            />
            <ColorField
              label={t("lab.colorRedDeep")}
              value={config.theme.redDeep}
              onChange={(redDeep) => lab.patchTheme({ redDeep })}
            />
            <ColorField
              label={t("lab.colorAccent")}
              value={config.theme.accent}
              onChange={(accent) => lab.patchTheme({ accent })}
            />
            <SectionLabel>{t("lab.sectionSurfaces")}</SectionLabel>
            <ColorField
              label={t("lab.colorCarbon")}
              value={config.theme.carbon}
              onChange={(carbon) => lab.patchTheme({ carbon })}
            />
            <ColorField
              label={t("lab.colorSurface")}
              value={config.theme.surface}
              onChange={(surface) => lab.patchTheme({ surface })}
            />
            <ColorField
              label={t("lab.colorInk")}
              value={config.theme.ink}
              onChange={(ink) => lab.patchTheme({ ink })}
            />
          </>
        ) : null}

        {tab === "ui" ? (
          <>
            <SectionLabel>{t("lab.sectionSkin")}</SectionLabel>
            <SelectField<LabSkin>
              label={t("lab.skin")}
              value={config.theme.skin}
              onChange={(skin) => lab.patchTheme({ skin })}
              options={[
                { value: "vivid", label: t("lab.skinVivid") },
                { value: "mature", label: t("lab.skinMature") },
              ]}
            />
            <p className="rounded border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/45">
              {t("lab.skinNote")}
            </p>
            <SectionLabel>{t("lab.sectionType")}</SectionLabel>
            <SelectField<LabFont>
              label={t("lab.fontFamily")}
              value={config.theme.font}
              onChange={(font) => lab.patchTheme({ font })}
              options={[
                { value: "sans", label: t("lab.fontSans") },
                { value: "condensed", label: t("lab.fontCondensed") },
                { value: "serif", label: t("lab.fontSerif") },
                { value: "mono", label: t("lab.fontMono") },
              ]}
            />
            <RangeField
              label={t("lab.fontScale")}
              value={config.theme.fontScale}
              min={0.85}
              max={1.35}
              step={0.01}
              suffix="×"
              onChange={(fontScale) => lab.patchTheme({ fontScale })}
            />
            <p className="rounded border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/45">
              {t("lab.typeNote")}
            </p>
            <SectionLabel>{t("lab.sectionShape")}</SectionLabel>
            <RangeField
              label={t("lab.radiusScale")}
              value={config.theme.radiusScale}
              min={0}
              max={1.6}
              step={0.05}
              suffix="×"
              onChange={(radiusScale) => lab.patchTheme({ radiusScale })}
            />
            <SelectField<LabButtonShape>
              label={t("lab.buttonShape")}
              value={config.theme.buttonShape}
              onChange={(buttonShape) => lab.patchTheme({ buttonShape })}
              options={[
                { value: "pill", label: t("lab.btnPill") },
                { value: "soft", label: t("lab.btnSoft") },
                { value: "square", label: t("lab.btnSquare") },
              ]}
            />
            <ToggleField
              label={t("lab.buttonCaps")}
              value={config.theme.buttonCaps}
              onChange={(buttonCaps) => lab.patchTheme({ buttonCaps })}
            />
            <p className="rounded border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/45">
              {t("lab.shapeNote")}
            </p>
            <SectionLabel>{t("lab.sectionMedia")}</SectionLabel>
            <RangeField
              label={t("lab.imageSaturation")}
              value={config.theme.imageSaturation}
              min={0}
              max={1.6}
              step={0.05}
              suffix="×"
              onChange={(imageSaturation) => lab.patchTheme({ imageSaturation })}
            />
          </>
        ) : null}

        {tab === "motion" ? (
          <>
            <SectionLabel>{t("lab.tabMotion")}</SectionLabel>
            <ToggleField
              label={t("lab.motionEnabled")}
              value={config.motion.enabled}
              onChange={(enabled) => lab.patchMotion({ enabled })}
            />
            <RangeField
              label={t("lab.motionSpeed")}
              value={config.motion.speed}
              min={0.25}
              max={3}
              step={0.05}
              suffix="×"
              onChange={(speed) => lab.patchMotion({ speed })}
            />
            <p className="rounded border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/45">
              {t("lab.motionNote")}
            </p>
          </>
        ) : null}

        {tab === "videos" ? (
          <>
            <SectionLabel>
              {t("lab.videosCount", {
                total: videoRows.length,
                changed: overridden,
              })}
            </SectionLabel>
            <TextInput
              value={videoFilter}
              placeholder={t("lab.videoFilter")}
              ariaLabel={t("lab.videoFilter")}
              onChange={setVideoFilter}
            />
            <div className="space-y-3">
              {videoRows.map(({ race, highlight, fallback }) => {
                const override = config.videos[highlight.id];
                return (
                  <div
                    key={highlight.id}
                    className={cn(
                      "space-y-2 border-l-2 pl-3",
                      override ? "border-[var(--f1-red)]" : "border-white/12",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/35">
                          R{String(race.round).padStart(2, "0")} ·{" "}
                          {loc(race.country, lang)}
                        </p>
                        <p className="mt-0.5 truncate text-[0.78rem] font-medium text-white/85">
                          {loc(highlight.title, lang)}
                        </p>
                      </div>
                      {override ? (
                        <button
                          type="button"
                          onClick={() => lab.setVideo(highlight.id, "")}
                          aria-label={t("lab.videoReset")}
                          title={t("lab.videoReset")}
                          className="shrink-0 rounded border border-white/15 p-1.5 text-white/55 transition-colors hover:border-[var(--f1-red)] hover:text-white"
                        >
                          <Undo2 className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                    </div>
                    <TextInput
                      value={override ?? ""}
                      placeholder={fallback}
                      ariaLabel={loc(highlight.title, lang)}
                      onChange={(url) => lab.setVideo(highlight.id, url)}
                    />
                  </div>
                );
              })}
            </div>
            <p className="rounded border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/45">
              {t("lab.videoNote")}
            </p>
          </>
        ) : null}

        {tab === "photos" ? (
          <>
            <SectionLabel>
              {t("lab.photosCount", {
                total: photoRows.length,
                changed: photosOverridden,
              })}
            </SectionLabel>
            <TextInput
              value={photoFilter}
              placeholder={t("lab.photoFilter")}
              ariaLabel={t("lab.photoFilter")}
              onChange={setPhotoFilter}
            />
            <div className="space-y-3">
              {photoRows.map((row) => {
                const override = config.images[row.key];
                return (
                  <div
                    key={row.key}
                    className="space-y-2 border-l-2 pl-3"
                    style={{
                      borderColor: override ? row.color : "rgba(255,255,255,0.12)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/35">
                          {row.group === "teams"
                            ? t("lab.sectionTeams")
                            : t("lab.sectionDrivers")}
                          {row.fallback ? null : ` · ${t("lab.photoNone")}`}
                        </p>
                        <p className="mt-0.5 truncate text-[0.78rem] font-medium text-white/85">
                          {row.name}
                        </p>
                      </div>
                      {override ? (
                        <button
                          type="button"
                          onClick={() => lab.setImage(row.key, "")}
                          aria-label={t("lab.photoReset")}
                          title={t("lab.photoReset")}
                          className="shrink-0 rounded border border-white/15 p-1.5 text-white/55 transition-colors hover:border-[var(--f1-red)] hover:text-white"
                        >
                          <Undo2 className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                    </div>
                    <TextInput
                      value={override ?? ""}
                      placeholder={row.fallback ?? "https://..."}
                      ariaLabel={row.name}
                      onChange={(url) => lab.setImage(row.key, url)}
                    />
                  </div>
                );
              })}
            </div>
            <p className="rounded border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/45">
              {t("lab.photoNote")}
            </p>
          </>
        ) : null}

        {tab === "presets" ? (
          <div className="space-y-2">
            {(["base", "team"] as const).map((group) => (
              <div key={group} className="space-y-2">
                <SectionLabel>
                  {group === "base"
                    ? t("lab.presetsBase")
                    : t("lab.presetsTeams")}
                </SectionLabel>
                {LAB_PRESETS.filter((preset) => preset.group === group).map(
                  (preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => lab.applyPreset(preset)}
                      className="flex w-full items-center gap-3 rounded border border-white/12 bg-white/[0.03] p-2.5 text-left transition-colors hover:border-white/35"
                    >
                      <span className="flex shrink-0 overflow-hidden rounded-sm border border-white/10">
                        {preset.swatch.map((color) => (
                          <span
                            key={color}
                            className="h-7 w-5"
                            style={{ background: color }}
                          />
                        ))}
                      </span>
                      <span className="text-[0.82rem] font-medium">
                        {preset.label ?? t(preset.labelKey as DictKey)}
                      </span>
                    </button>
                  ),
                )}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <footer className="border-t border-white/12 px-4 py-3">
        <p className="mb-2.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/35">
          {lab.saving
            ? t("lab.statusSaving")
            : lab.justSaved
              ? t("lab.statusSaved")
              : lab.dirty
                ? t("lab.statusDirty")
                : t("lab.statusClean")}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => lab.save()}
            disabled={lab.saving || !lab.dirty}
            className="flex flex-1 items-center justify-center gap-2 rounded bg-[var(--f1-red)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {lab.justSaved ? <Check className="h-4 w-4" /> : null}
            {lab.justSaved ? t("common.saved") : t("common.save")}
          </button>
          <button
            type="button"
            onClick={() => lab.reset()}
            disabled={lab.saving}
            aria-label={t("lab.reset")}
            title={t("lab.reset")}
            className="rounded border border-white/15 p-2.5 text-white/55 transition-colors hover:border-[var(--f1-red)] hover:text-white disabled:opacity-40"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </aside>
  );
}
