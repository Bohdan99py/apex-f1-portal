export type LabFont = "sans" | "condensed" | "serif" | "mono";

export interface LabTheme {
  red: string;
  redDeep: string;
  accent: string;
  carbon: string;
  surface: string;
  ink: string;
  border: string;
  font: LabFont;
  fontScale: number;
}

export interface LabMotion {
  enabled: boolean;
  speed: number;
}

export interface LabConfig {
  version: number;
  theme: LabTheme;
  motion: LabMotion;
}

export const LAB_KV_KEY = "f1_lab_config";

export const FONT_STACKS: Record<LabFont, string> = {
  sans: "var(--font-sans), system-ui, sans-serif",
  condensed:
    "'Arial Narrow', 'Roboto Condensed', 'Helvetica Neue Condensed', var(--font-sans), sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "'JetBrains Mono', 'Consolas', ui-monospace, monospace",
};

export const DEFAULT_LAB_CONFIG: LabConfig = {
  version: 1,
  theme: {
    red: "#e10600",
    redDeep: "#7a0300",
    accent: "#ff5a4d",
    carbon: "#0b0b0f",
    surface: "#101017",
    ink: "#12121a",
    border: "rgba(255, 255, 255, 0.12)",
    font: "sans",
    fontScale: 1,
  },
  motion: {
    enabled: true,
    speed: 1,
  },
};

export interface LabPreset {
  id: string;
  labelKey: string;
  swatch: string[];
  theme: Partial<LabTheme>;
  motion?: Partial<LabMotion>;
}

export const LAB_PRESETS: LabPreset[] = [
  {
    id: "classic",
    labelKey: "lab.presetClassic",
    swatch: ["#0b0b0f", "#e10600", "#ff5a4d"],
    theme: {
      red: "#e10600",
      redDeep: "#7a0300",
      accent: "#ff5a4d",
      carbon: "#0b0b0f",
      surface: "#101017",
      ink: "#12121a",
    },
  },
  {
    id: "scuderia",
    labelKey: "lab.presetScuderia",
    swatch: ["#12070a", "#ff2800", "#ffd45e"],
    theme: {
      red: "#ff2800",
      redDeep: "#4a0500",
      accent: "#ffd45e",
      carbon: "#12070a",
      surface: "#1b0c10",
      ink: "#200f13",
    },
  },
  {
    id: "papaya",
    labelKey: "lab.presetPapaya",
    swatch: ["#100b06", "#ff8000", "#ffc46b"],
    theme: {
      red: "#ff8000",
      redDeep: "#4a2400",
      accent: "#ffc46b",
      carbon: "#100b06",
      surface: "#180f07",
      ink: "#1d130a",
    },
  },
  {
    id: "midnight",
    labelKey: "lab.presetMidnight",
    swatch: ["#070a14", "#3671c6", "#64c4ff"],
    theme: {
      red: "#3671c6",
      redDeep: "#0b1e46",
      accent: "#64c4ff",
      carbon: "#070a14",
      surface: "#0d1220",
      ink: "#111828",
    },
  },
  {
    id: "petronas",
    labelKey: "lab.presetPetronas",
    swatch: ["#04100e", "#00d7b6", "#7cf5df"],
    theme: {
      red: "#00d7b6",
      redDeep: "#003f36",
      accent: "#7cf5df",
      carbon: "#04100e",
      surface: "#081815",
      ink: "#0b1f1b",
    },
  },
];

const CLAMPS = {
  fontScale: [0.85, 1.35],
  speed: [0.25, 3],
} as const;

function num(
  value: unknown,
  fallback: number,
  range: readonly [number, number],
): number {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(parsed, range[0]), range[1]);
}

function color(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > 64) return fallback;
  if (/[;{}<>()]/.test(trimmed) && !/^rgba?\([\d\s.,%]+\)$/.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

function pick<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

export function normalizeLabConfig(input: unknown): LabConfig {
  const raw = (input ?? {}) as Partial<LabConfig>;
  const theme = (raw.theme ?? {}) as Partial<LabTheme>;
  const motion = (raw.motion ?? {}) as Partial<LabMotion>;
  const d = DEFAULT_LAB_CONFIG;

  return {
    version: 1,
    theme: {
      red: color(theme.red, d.theme.red),
      redDeep: color(theme.redDeep, d.theme.redDeep),
      accent: color(theme.accent, d.theme.accent),
      carbon: color(theme.carbon, d.theme.carbon),
      surface: color(theme.surface, d.theme.surface),
      ink: color(theme.ink, d.theme.ink),
      border: color(theme.border, d.theme.border),
      font: pick<LabFont>(
        theme.font,
        ["sans", "condensed", "serif", "mono"],
        d.theme.font,
      ),
      fontScale: num(theme.fontScale, d.theme.fontScale, CLAMPS.fontScale),
    },
    motion: {
      enabled:
        typeof motion.enabled === "boolean" ? motion.enabled : d.motion.enabled,
      speed: num(motion.speed, d.motion.speed, CLAMPS.speed),
    },
  };
}

export function labCssVars(config: LabConfig): Record<string, string> {
  const { theme, motion } = config;
  return {
    "--f1-red": theme.red,
    "--f1-red-deep": theme.redDeep,
    "--f1-accent": theme.accent,
    "--f1-carbon": theme.carbon,
    "--f1-surface": theme.surface,
    "--f1-ink": theme.ink,
    "--f1-border": theme.border,
    "--f1-font": FONT_STACKS[theme.font],
    "--f1-font-scale": String(theme.fontScale),
    "--f1-anim": String(motion.speed),
  };
}

export function isDefaultLabConfig(config: LabConfig): boolean {
  return JSON.stringify(config) === JSON.stringify(DEFAULT_LAB_CONFIG);
}
