"use client";

import { clsx } from "clsx";
import { Check, ChevronDown, Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import {
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useLocale } from "@/lib/i18n/client";
import type { Language } from "@/lib/i18n/config";

const DEFAULT_ACCENT = "#B8A3D9";
const HEX_RE = /^#([\dA-Fa-f]{6})$/;

function hexToRgba(hex: string, alpha: number): string {
  const match = HEX_RE.exec(hex);
  const value = match ? match[1] : DEFAULT_ACCENT.slice(1);
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function normalizeAccent(input?: string): string {
  if (!input) return DEFAULT_ACCENT;
  return HEX_RE.test(input) ? input : DEFAULT_ACCENT;
}

export type LanguageSwitcherVariant = "dark" | "transparent" | "light";

export interface LanguageSwitcherColors {
  /** Hex (#RRGGBB) — drives hover bg / hover border / open ring / active item. */
  accent?: string;
  /** Trigger background — any CSS color (hex / rgba / hsl / "transparent"). */
  triggerBg?: string;
  /** Trigger text color. */
  triggerText?: string;
  /** Trigger border color. */
  triggerBorder?: string;
  /** Dropdown panel background. */
  dropdownBg?: string;
  /** Dropdown item text (resting state). */
  dropdownText?: string;
  /** Dropdown panel border. */
  dropdownBorder?: string;
  /** Dropdown item text on hover/highlight (defaults to triggerText). */
  dropdownTextHover?: string;
}

export interface LanguageSwitcherCommonProps {
  languages: Language[];
  /** Preset palette. Each color is overridable via `colors`. */
  variant?: LanguageSwitcherVariant;
  /** Shortcut for `colors.accent`. */
  accentColor?: string;
  /** Partial color overrides — wins over `variant` preset. */
  colors?: LanguageSwitcherColors;
  mobile?: boolean;
  modalTitle?: string;
  align?: "start" | "center" | "end";
  showChevron?: boolean;
  showGlobeIcon?: boolean;
  showNativeName?: boolean;
  className?: string;
  /**
   * Pass this ONLY if your app HIDES the default locale from the URL (middleware rewrites
   * `/foo` → `/<default>/foo`, so the default-locale pages have no prefix). Switching TO this
   * code then produces a CLEAN url (no prefix); switching to any other code prefixes `/<code>`.
   * Omit it for the canonical all-locales-prefixed setup (every page is `/<locale>/...`),
   * where switching simply replaces the leading locale segment.
   */
  defaultLocale?: string;
}

const PRESETS: Record<
  LanguageSwitcherVariant,
  Required<LanguageSwitcherColors>
> = {
  dark: {
    accent: DEFAULT_ACCENT,
    triggerBg: "rgba(0, 0, 0, 0.4)",
    triggerText: "rgba(255, 255, 255, 0.9)",
    triggerBorder: "rgba(255, 255, 255, 0.1)",
    dropdownBg: "rgba(0, 0, 0, 0.9)",
    dropdownText: "rgba(255, 255, 255, 0.8)",
    dropdownBorder: "rgba(255, 255, 255, 0.1)",
    dropdownTextHover: "rgba(255, 255, 255, 1)",
  },
  transparent: {
    accent: DEFAULT_ACCENT,
    triggerBg: "transparent",
    triggerText: "rgba(255, 255, 255, 0.9)",
    triggerBorder: "rgba(255, 255, 255, 0.1)",
    dropdownBg: "rgba(0, 0, 0, 0.9)",
    dropdownText: "rgba(255, 255, 255, 0.8)",
    dropdownBorder: "rgba(255, 255, 255, 0.1)",
    dropdownTextHover: "rgba(255, 255, 255, 1)",
  },
  light: {
    accent: DEFAULT_ACCENT,
    triggerBg: "rgba(255, 255, 255, 0.8)",
    triggerText: "rgba(0, 0, 0, 0.8)",
    triggerBorder: "rgba(0, 0, 0, 0.1)",
    dropdownBg: "rgba(255, 255, 255, 0.95)",
    dropdownText: "rgba(0, 0, 0, 0.8)",
    dropdownBorder: "rgba(0, 0, 0, 0.1)",
    dropdownTextHover: "rgba(0, 0, 0, 1)",
  },
};

type OriginX = "left" | "right" | "center";
interface Coords {
  top: number;
  left?: number;
  right?: number;
  originX: OriginX;
}

// Self-contained custom dropdown (NO @radix-ui — only clsx + lucide-react). The focus ring is
// bound to the OPEN state, not to :focus/:focus-visible, so the outline never "sticks" after
// closing and doesn't depend on the browser's focus heuristic. The menu renders in a portal
// (not clipped by overflow), positioned from the trigger. Closes on: outside click / Escape /
// select / scroll / resize. Keyboard: ↑↓ Home End Enter Esc Tab. Show + hide are animated.
export function LanguageSwitcherCommon({
  languages,
  variant = "dark",
  accentColor,
  colors,
  mobile = false,
  modalTitle = "Language",
  align = "end",
  showChevron = true,
  showGlobeIcon = false,
  showNativeName = true,
  className,
  defaultLocale,
}: LanguageSwitcherCommonProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [panelMounted, setPanelMounted] = useState(false); // keep in DOM during the exit animation
  const [visible, setVisible] = useState(false); // animation target state (in / out)
  const [activeIndex, setActiveIndex] = useState(0);
  const [coords, setCoords] = useState<Coords>({ top: 0, originX: "right" });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const knownCodes = languages.map((l) => l.code);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Open: focus the menu, animate in, attach close listeners (outside click / scroll / resize).
  useEffect(() => {
    if (!open) {
      // Run the exit (visible→false), then unmount the panel after the animation.
      setVisible(false);
      const t = window.setTimeout(() => setPanelMounted(false), 170);
      return () => window.clearTimeout(t);
    }
    menuRef.current?.focus();
    const raf = requestAnimationFrame(() => setVisible(true));
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (menuRef.current?.contains(t) || triggerRef.current?.contains(t)) return;
      setOpen(false);
    };
    const onClose = () => setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onClose);
    window.addEventListener("scroll", onClose, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onClose);
      window.removeEventListener("scroll", onClose, true);
    };
  }, [open]);

  // Hide the switcher entirely when only one language is active.
  if (languages.length <= 1) return null;

  const preset = PRESETS[variant];
  const palette: Required<LanguageSwitcherColors> = {
    accent: normalizeAccent(accentColor ?? colors?.accent ?? preset.accent),
    triggerBg: colors?.triggerBg ?? preset.triggerBg,
    triggerText: colors?.triggerText ?? preset.triggerText,
    triggerBorder: colors?.triggerBorder ?? preset.triggerBorder,
    dropdownBg: colors?.dropdownBg ?? preset.dropdownBg,
    dropdownText: colors?.dropdownText ?? preset.dropdownText,
    dropdownBorder: colors?.dropdownBorder ?? preset.dropdownBorder,
    dropdownTextHover: colors?.dropdownTextHover ?? preset.dropdownTextHover,
  };

  const cssVars = {
    "--ls-accent": palette.accent,
    "--ls-accent-10": hexToRgba(palette.accent, 0.1),
    "--ls-accent-30": hexToRgba(palette.accent, 0.3),
    "--ls-accent-50": hexToRgba(palette.accent, 0.5),
    "--ls-trigger-bg": palette.triggerBg,
    "--ls-trigger-text": palette.triggerText,
    "--ls-trigger-border": palette.triggerBorder,
    "--ls-dropdown-bg": palette.dropdownBg,
    "--ls-dropdown-text": palette.dropdownText,
    "--ls-dropdown-border": palette.dropdownBorder,
    "--ls-dropdown-text-hover": palette.dropdownTextHover,
  } as CSSProperties;

  const handleLanguageChange = (code: string) => {
    const parts = pathname.split("/").filter(Boolean);
    // Strip the leading locale segment if present → clean path without any prefix.
    if (parts.length > 0 && knownCodes.includes(parts[0])) parts.shift();
    const clean = parts.length > 0 ? `/${parts.join("/")}` : "/";
    // Target the default locale that is HIDDEN from the URL → no prefix. Otherwise prefix /<code>.
    const target =
      code === defaultLocale
        ? clean
        : clean === "/"
          ? `/${code}`
          : `/${code}${clean}`;
    router.push(target);
  };

  const closeMenu = (focusTrigger = false) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  };

  const openMenu = () => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const top = r.bottom + 8;
    const next: Coords =
      align === "start"
        ? { top, left: r.left, originX: "left" }
        : align === "center"
          ? { top, left: r.left + r.width / 2, originX: "center" }
          : { top, right: window.innerWidth - r.right, originX: "right" };
    setCoords(next);
    const idx = languages.findIndex((l) => l.code === currentLocale);
    setActiveIndex(idx < 0 ? 0 : idx);
    setPanelMounted(true);
    setOpen(true);
  };

  const selectLanguage = (code: string) => {
    closeMenu();
    handleLanguageChange(code);
  };

  const onMenuKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % languages.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + languages.length) % languages.length);
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(languages.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        selectLanguage(languages[activeIndex].code);
        break;
      case "Escape":
        e.preventDefault();
        closeMenu(true);
        break;
      case "Tab":
        closeMenu();
        break;
    }
  };

  const onTriggerKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      openMenu();
    }
  };

  if (!isMounted) {
    return (
      <div
        style={cssVars}
        className={
          mobile ? "hidden" : "w-[70px] h-[38px] rounded-xl bg-transparent"
        }
      />
    );
  }

  const currentLanguage = languages.find((lang) => lang.code === currentLocale);

  return (
    <div style={cssVars} className="inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Select language"
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={onTriggerKeyDown}
        className={clsx(
          "rounded-xl px-3 py-2 text-sm transition-all duration-200 backdrop-blur-md",
          "flex items-center gap-2 border outline-none",
          "bg-[var(--ls-trigger-bg)] text-[var(--ls-trigger-text)] border-[var(--ls-trigger-border)]",
          "hover:border-[var(--ls-accent-50)] hover:bg-[var(--ls-accent-10)]",
          // Ring is bound to the OPEN state, not :focus → no sticking outline after close.
          open && "ring-1 ring-[var(--ls-accent)]",
          className,
        )}
      >
        {showGlobeIcon && (
          <Globe className="w-4 h-4 opacity-70" aria-hidden="true" />
        )}
        <span className="uppercase font-semibold tracking-wide">
          {currentLanguage?.code || currentLocale}
        </span>
        {showChevron && (
          <ChevronDown
            className={clsx(
              "w-4 h-4 opacity-60 transition-transform duration-200",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        )}
      </button>

      {panelMounted &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            tabIndex={-1}
            aria-activedescendant={`ls-item-${activeIndex}`}
            onKeyDown={onMenuKeyDown}
            style={{
              ...cssVars,
              position: "fixed",
              top: coords.top,
              left: coords.left,
              right: coords.right,
              transformOrigin: `top ${coords.originX}`,
              transform: `${align === "center" ? "translateX(-50%) " : ""}translateY(${visible ? "0px" : "-4px"}) scale(${visible ? 1 : 0.98})`,
              opacity: visible ? 1 : 0,
              transition: "opacity 150ms ease, transform 150ms ease",
              pointerEvents: visible ? "auto" : "none",
              zIndex: 50,
            }}
            className={clsx(
              "min-w-[180px] rounded-xl shadow-2xl p-1 outline-none backdrop-blur-xl border",
              "bg-[var(--ls-dropdown-bg)] text-[var(--ls-dropdown-text)] border-[var(--ls-dropdown-border)]",
              mobile && "w-[280px] max-w-[90vw]",
            )}
          >
            {mobile && (
              <div className="px-3 py-2 mb-1 border-b border-[var(--ls-dropdown-border)]">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ls-accent)]">
                  {modalTitle}
                </p>
              </div>
            )}
            {languages.map((language, i) => {
              const isActive = language.code === currentLocale;
              const isHighlighted = i === activeIndex;
              return (
                <button
                  key={language.code}
                  id={`ls-item-${i}`}
                  role="menuitem"
                  type="button"
                  tabIndex={-1}
                  onClick={() => selectLanguage(language.code)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={clsx(
                    "w-full px-3 py-2 rounded-lg text-sm cursor-pointer outline-none text-left",
                    "flex items-center justify-between gap-3",
                    isHighlighted &&
                      "bg-[var(--ls-accent-10)] text-[var(--ls-dropdown-text-hover)]",
                    isActive && "text-[var(--ls-accent)] bg-[var(--ls-accent-10)]",
                  )}
                >
                  <div
                    className={
                      mobile
                        ? "flex flex-col items-start"
                        : "flex items-center gap-2"
                    }
                  >
                    <span className="uppercase font-semibold text-xs tracking-wide opacity-70">
                      {language.code}
                    </span>
                    {showNativeName &&
                      (mobile ? (
                        <span className="font-medium">{language.name}</span>
                      ) : (
                        <>
                          <span className="opacity-40">-</span>
                          <span>{language.name}</span>
                        </>
                      ))}
                  </div>
                  {isActive && (
                    <Check
                      className="w-4 h-4 text-[var(--ls-accent)]"
                      aria-label="Current language"
                    />
                  )}
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
}
