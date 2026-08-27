"use client";

import { useRouter } from "next/navigation";
import { type CSSProperties, useEffect, useState } from "react";

const noDrag = { WebkitAppRegion: "no-drag" } as CSSProperties;

export function DesktopBackButton() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(Boolean(window.desktop?.isDesktop));
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => router.back()}
      aria-label="Назад"
      title="Назад"
      style={noDrag}
      className="fixed top-3 left-3 z-[10000] flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-lg text-white/70 backdrop-blur transition hover:bg-black/70 hover:text-white"
    >
      ←
    </button>
  );
}
