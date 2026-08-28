"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import { releaseScrollLockIfIdle } from "@/hooks/use-scroll-lock";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const { t } = useLang();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Сторож на випадок, якщо якесь вікно лишило body без прокрутки:
  // при зміні маршруту, коли жодного блокування немає, overflow знімається.
  useEffect(() => {
    releaseScrollLockIfIdle();
  }, []);

  useEffect(() => {
    if (pathname) releaseScrollLockIfIdle();
  }, [pathname]);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("common.toTop")}
      title={t("common.toTop")}
      className={cn(
        "fixed bottom-4 left-4 z-[110] inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[var(--f1-surface)]/90 text-white/70 shadow-xl backdrop-blur transition-all duration-300 hover:border-[var(--f1-red)] hover:text-white",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
