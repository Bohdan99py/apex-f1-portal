export type LabFont = "sans" | "condensed" | "serif" | "mono";
export type LabSkin = "vivid" | "mature";
export type LabButtonShape = "pill" | "soft" | "square";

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
  skin: LabSkin;
  radiusScale: number;
  buttonShape: LabButtonShape;
  buttonCaps: boolean;
  imageSaturation: number;
}

export interface LabMotion {
  enabled: boolean;
  speed: number;
}

export interface LabConfig {
  version: number;
  theme: LabTheme;
  motion: LabMotion;
  videos: Record<string, string>;
  images: Record<string, string>;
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
    skin: "vivid",
    radiusScale: 1,
    buttonShape: "pill",
    buttonCaps: false,
    imageSaturation: 1,
  },
  motion: {
    enabled: true,
    speed: 1,
  },
  videos: {},
  images: {},
};

export type LabPresetGroup = "base" | "team";

export interface LabPreset {
  id: string;
  group: LabPresetGroup;
  // Базові пресети беруть назву зі словника, командні — це власні назви,
  // які не перекладаються, тому лежать прямо тут.
  labelKey?: string;
  label?: string;
  swatch: string[];
  theme: Partial<LabTheme>;
  motion?: Partial<LabMotion>;
}

export const LAB_PRESETS: LabPreset[] = [
  {
    id: "classic",
    group: "base",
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
    id: "business",
    group: "base",
    labelKey: "lab.presetBusiness",
    swatch: ["#0d0f12", "#8f9aa6", "#d7dde4"],
    theme: {
      red: "#8f9aa6",
      redDeep: "#3a424c",
      accent: "#d7dde4",
      carbon: "#0d0f12",
      surface: "#14171c",
      ink: "#181c22",
      skin: "mature",
      font: "condensed",
      radiusScale: 0.35,
      buttonShape: "soft",
      buttonCaps: true,
      imageSaturation: 0.55,
    },
    motion: { speed: 1.6 },
  },
  {
    id: "team-mercedes",
    group: "team",
    label: "Mercedes",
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
  {
    id: "team-ferrari",
    group: "team",
    label: "Ferrari",
    swatch: ["#12070a", "#ff2800", "#ffb199"],
    theme: {
      red: "#ff2800",
      redDeep: "#4a0500",
      accent: "#ffb199",
      carbon: "#12070a",
      surface: "#1b0c10",
      ink: "#200f13",
    },
  },
  {
    id: "team-mclaren",
    group: "team",
    label: "McLaren",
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
    id: "team-redbull",
    group: "team",
    label: "Red Bull",
    swatch: ["#070a14", "#3671c6", "#7fb0ff"],
    theme: {
      red: "#3671c6",
      redDeep: "#0b1e46",
      accent: "#7fb0ff",
      carbon: "#070a14",
      surface: "#0d1220",
      ink: "#111828",
    },
  },
  {
    id: "team-racingbulls",
    group: "team",
    label: "Racing Bulls",
    swatch: ["#080a16", "#6692ff", "#9db6ff"],
    theme: {
      red: "#6692ff",
      redDeep: "#141c3a",
      accent: "#9db6ff",
      carbon: "#080a16",
      surface: "#0e1224",
      ink: "#12172c",
    },
  },
  {
    id: "team-alpine",
    group: "team",
    label: "Alpine",
    swatch: ["#140811", "#ff87bc", "#ffb9d6"],
    theme: {
      red: "#ff87bc",
      redDeep: "#3d1226",
      accent: "#ffb9d6",
      carbon: "#140811",
      surface: "#1d0d19",
      ink: "#22101d",
    },
  },
  {
    id: "team-williams",
    group: "team",
    label: "Williams",
    swatch: ["#05101a", "#64c4ff", "#a5dcff"],
    theme: {
      red: "#64c4ff",
      redDeep: "#0b2b3d",
      accent: "#a5dcff",
      carbon: "#05101a",
      surface: "#091827",
      ink: "#0c1e30",
    },
  },
  {
    id: "team-astonmartin",
    group: "team",
    label: "Aston Martin",
    swatch: ["#04120d", "#229971", "#5fd9a8"],
    theme: {
      red: "#229971",
      redDeep: "#062e21",
      accent: "#5fd9a8",
      carbon: "#04120d",
      surface: "#071c15",
      ink: "#09231a",
    },
  },
  {
    id: "team-haas",
    group: "team",
    label: "Haas",
    swatch: ["#0c0d0f", "#b6babd", "#e3e7ea"],
    theme: {
      red: "#b6babd",
      redDeep: "#2a2c2e",
      accent: "#e3e7ea",
      carbon: "#0c0d0f",
      surface: "#131518",
      ink: "#17191d",
    },
  },
  {
    id: "team-audi",
    group: "team",
    label: "Audi",
    swatch: ["#11060a", "#c5122e", "#ff7a8f"],
    theme: {
      red: "#c5122e",
      redDeep: "#3a0510",
      accent: "#ff7a8f",
      carbon: "#11060a",
      surface: "#1a0910",
      ink: "#1f0c14",
    },
  },
  {
    id: "team-cadillac",
    group: "team",
    label: "Cadillac",
    swatch: ["#100e08", "#b3995d", "#e2cd97"],
    theme: {
      red: "#b3995d",
      redDeep: "#2b2415",
      accent: "#e2cd97",
      carbon: "#100e08",
      surface: "#19160d",
      ink: "#1e1a11",
    },
  },
];

const CLAMPS = {
  fontScale: [0.85, 1.35],
  speed: [0.25, 3],
  radiusScale: [0, 1.6],
  imageSaturation: [0, 1.6],
} as const;

export const BUTTON_RADIUS: Record<LabButtonShape, string> = {
  pill: "999px",
  soft: "10px",
  square: "2px",
};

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

function urlMap(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!value || typeof value !== "object") return out;
  for (const [key, url] of Object.entries(value as Record<string, unknown>)) {
    if (typeof key !== "string" || key.length === 0 || key.length > 64) continue;
    if (typeof url !== "string") continue;
    const trimmed = url.trim();
    if (trimmed.length === 0 || trimmed.length > 1000) continue;
    if (!/^https?:\/\//i.test(trimmed)) continue;
    out[key] = trimmed;
  }
  return out;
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
      skin: pick<LabSkin>(theme.skin, ["vivid", "mature"], d.theme.skin),
      radiusScale: num(theme.radiusScale, d.theme.radiusScale, CLAMPS.radiusScale),
      buttonShape: pick<LabButtonShape>(
        theme.buttonShape,
        ["pill", "soft", "square"],
        d.theme.buttonShape,
      ),
      buttonCaps:
        typeof theme.buttonCaps === "boolean"
          ? theme.buttonCaps
          : d.theme.buttonCaps,
      imageSaturation: num(
        theme.imageSaturation,
        d.theme.imageSaturation,
        CLAMPS.imageSaturation,
      ),
    },
    motion: {
      enabled:
        typeof motion.enabled === "boolean" ? motion.enabled : d.motion.enabled,
      speed: num(motion.speed, d.motion.speed, CLAMPS.speed),
    },
    videos: urlMap(raw.videos),
    images: urlMap(raw.images),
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
    "--f1-radius-scale": String(theme.radiusScale),
    "--f1-btn-radius": BUTTON_RADIUS[theme.buttonShape],
    "--f1-img-saturation": String(theme.imageSaturation),
  };
}

export function isDefaultLabConfig(config: LabConfig): boolean {
  return JSON.stringify(config) === JSON.stringify(DEFAULT_LAB_CONFIG);
}
