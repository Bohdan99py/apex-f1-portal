"use client";

import { FlaskConical } from "lucide-react";
import { LabPanel } from "@/components/lab/LabPanel";
import { useLang } from "@/contexts/lang-context";
import { useLab } from "@/lib/lab/client";

export function LabLauncher() {
  const lab = useLab();
  const { t } = useLang();

  return (
    <>
      <button
        type="button"
        onClick={() => lab.setOpen(!lab.open)}
        className="fixed bottom-4 right-4 z-[110] inline-flex items-center gap-2 rounded-full bg-[var(--f1-red)] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[var(--f1-red)]/30 transition-transform hover:-translate-y-0.5"
      >
        <FlaskConical className="h-4 w-4" />
        <span>{t("lab.button")}</span>
        {lab.dirty ? (
          <span className="h-2 w-2 rounded-full bg-white" />
        ) : null}
      </button>
      {lab.open ? <LabPanel /> : null}
    </>
  );
}
