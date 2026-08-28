"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import {
  ColorField,
  RangeField,
  SelectField,
  ToggleField,
} from "@/components/lab/controls";
import { useLang } from "@/contexts/lang-context";
import type { DictKey } from "@/lib/i18n-site/dict";
import { useLab } from "@/lib/lab/client";
import { LAB_PRESETS, type LabFont } from "@/lib/lab/config";
import { cn } from "@/lib/utils";

type TabId = "colors" | "type" | "motion" | "presets";

const TABS: { id: TabId; key: DictKey }[] = [
  { id: "colors", key: "lab.tabColors" },
  { id: "type", key: "lab.tabType" },
  { id: "motion", key: "lab.tabMotion" },
  { id: "presets", key: "lab.tabPresets" },
];

export function LabPanel() {
  const lab = useLab();
  const { t } = useLang();
  const [tab, setTab] = useState<TabId>("colors");
  const { config } = lab;

  if (!lab.open) return null;

  return (
    <aside className="animate-slide-in-right fixed inset-y-0 right-0 z-[130] flex w-full max-w-[400px] flex-col border-l border-white/10 bg-[var(--f1-surface)] shadow-2xl">
      <header className="flex items-start justify-between gap-3 border-b border-white/10 p-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em]">
            {t("lab.title")}
          </p>
          <p className="mt-1 text-[0.74rem] leading-snug text-white/40">
            {t("lab.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => lab.setOpen(false)}
          aria-label={t("common.close")}
          className="rounded-full border border-white/15 p-1.5 text-white/60 transition-colors hover:border-[var(--f1-red)] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </header>

      <nav className="flex flex-wrap gap-1.5 border-b border-white/10 p-3">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[0.75rem] transition-colors",
              tab === item.id
                ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white"
                : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
            )}
          >
            {t(item.key)}
          </button>
        ))}
      </nav>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {tab === "colors" ? (
          <>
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

        {tab === "type" ? (
          <>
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
            <p className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/40">
              {t("lab.typeNote")}
            </p>
          </>
        ) : null}

        {tab === "motion" ? (
          <>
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
            <p className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-[0.74rem] leading-relaxed text-white/40">
              {t("lab.motionNote")}
            </p>
          </>
        ) : null}

        {tab === "presets" ? (
          <div className="space-y-2.5">
            {LAB_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => lab.applyPreset(preset)}
                className="flex w-full items-center gap-3 rounded-xl border border-white/12 bg-white/[0.03] p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30"
              >
                <span className="flex shrink-0 overflow-hidden rounded-lg border border-white/10">
                  {preset.swatch.map((color) => (
                    <span
                      key={color}
                      className="h-8 w-5"
                      style={{ background: color }}
                    />
                  ))}
                </span>
                <span className="text-sm font-semibold">
                  {t(preset.labelKey as DictKey)}
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <footer className="flex items-center gap-2 border-t border-white/10 p-4">
        <button
          type="button"
          onClick={() => lab.save()}
          disabled={lab.saving || !lab.dirty}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--f1-red)] px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-45"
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
          className="rounded-full border border-white/15 p-2.5 text-white/60 transition-colors hover:border-[var(--f1-red)] hover:text-white disabled:opacity-45"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </footer>
    </aside>
  );
}
