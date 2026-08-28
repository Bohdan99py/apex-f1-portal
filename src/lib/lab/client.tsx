"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  DEFAULT_LAB_CONFIG,
  type LabConfig,
  type LabMotion,
  type LabPreset,
  type LabTheme,
  labCssVars,
} from "./config";

interface LabContextValue {
  config: LabConfig;
  dirty: boolean;
  saving: boolean;
  justSaved: boolean;
  open: boolean;
  setOpen: (value: boolean) => void;
  patchTheme: (patch: Partial<LabTheme>) => void;
  patchMotion: (patch: Partial<LabMotion>) => void;
  setVideo: (id: string, url: string) => void;
  videoUrl: (id: string, fallback: string) => string;
  setImage: (key: string, url: string) => void;
  imageUrl: (key: string, fallback: string | null) => string | null;
  applyPreset: (preset: LabPreset) => void;
  save: () => Promise<void>;
  reset: () => Promise<void>;
}

// Окремий контекст лише для медіа (фото + відео). Компоненти сайту підписані саме на
// нього, тому рух повзунка кольору в панелі не перемальовує кожну картку зі знімком.
interface LabMediaValue {
  imageUrl: (key: string, fallback: string | null) => string | null;
  videoUrl: (id: string, fallback: string) => string;
}

const LabContext = createContext<LabContextValue | null>(null);
const LabMediaContext = createContext<LabMediaValue>({
  imageUrl: (_key, fallback) => fallback,
  videoUrl: (_id, fallback) => fallback,
});

export function LabProvider({
  initialConfig,
  children,
}: {
  initialConfig: LabConfig;
  children: ReactNode;
}) {
  const [config, setConfig] = useState<LabConfig>(initialConfig);
  const [saved, setSaved] = useState(() => JSON.stringify(initialConfig));
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const serialized = useMemo(() => JSON.stringify(config), [config]);
  const dirty = serialized !== saved;

  useEffect(() => {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(labCssVars(config))) {
      root.style.setProperty(name, value);
    }
    root.dataset.motion = config.motion.enabled ? "on" : "off";
    root.dataset.ui = config.theme.skin;
    root.dataset.btnCaps = config.theme.buttonCaps ? "on" : "off";
  }, [config]);

  useEffect(() => {
    let active = true;
    fetch("/api/lab")
      .then((response) => response.json())
      .then((data: { ok: boolean; config?: LabConfig }) => {
        if (!active || !data.ok || !data.config) return;
        const next = JSON.stringify(data.config);
        if (next === JSON.stringify(initialConfig)) return;
        setConfig(data.config);
        setSaved(next);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [initialConfig]);

  useEffect(() => {
    return () => {
      if (savedTimer.current) clearTimeout(savedTimer.current);
    };
  }, []);

  const patchTheme = useCallback((patch: Partial<LabTheme>) => {
    setConfig((prev) => ({ ...prev, theme: { ...prev.theme, ...patch } }));
  }, []);

  const patchMotion = useCallback((patch: Partial<LabMotion>) => {
    setConfig((prev) => ({ ...prev, motion: { ...prev.motion, ...patch } }));
  }, []);

  const setVideo = useCallback((id: string, url: string) => {
    setConfig((prev) => {
      const videos = { ...prev.videos };
      const trimmed = url.trim();
      if (trimmed.length === 0) delete videos[id];
      else videos[id] = trimmed;
      return { ...prev, videos };
    });
  }, []);

  const videoUrl = useCallback(
    (id: string, fallback: string) => config.videos[id] ?? fallback,
    [config.videos],
  );

  const setImage = useCallback((key: string, url: string) => {
    setConfig((prev) => {
      const images = { ...prev.images };
      const trimmed = url.trim();
      if (trimmed.length === 0) delete images[key];
      else images[key] = trimmed;
      return { ...prev, images };
    });
  }, []);

  const imageUrl = useCallback(
    (key: string, fallback: string | null) => config.images[key] ?? fallback,
    [config.images],
  );

  const applyPreset = useCallback((preset: LabPreset) => {
    setConfig((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...preset.theme },
      motion: { ...prev.motion, ...(preset.motion ?? {}) },
    }));
  }, []);

  const markSaved = useCallback((next: LabConfig) => {
    setConfig(next);
    setSaved(JSON.stringify(next));
    setJustSaved(true);
    if (savedTimer.current) clearTimeout(savedTimer.current);
    savedTimer.current = setTimeout(() => setJustSaved(false), 2200);
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    try {
      const response = await fetch("/api/lab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        config?: LabConfig;
      };
      if (data.ok && data.config) markSaved(data.config);
    } finally {
      setSaving(false);
    }
  }, [config, markSaved]);

  const reset = useCallback(async () => {
    setSaving(true);
    try {
      const response = await fetch("/api/lab", { method: "DELETE" });
      const data = (await response.json()) as {
        ok: boolean;
        config?: LabConfig;
      };
      markSaved(data.ok && data.config ? data.config : DEFAULT_LAB_CONFIG);
    } finally {
      setSaving(false);
    }
  }, [markSaved]);

  const value = useMemo<LabContextValue>(
    () => ({
      config,
      dirty,
      saving,
      justSaved,
      open,
      setOpen,
      patchTheme,
      patchMotion,
      setVideo,
      videoUrl,
      setImage,
      imageUrl,
      applyPreset,
      save,
      reset,
    }),
    [
      config,
      dirty,
      saving,
      justSaved,
      open,
      patchTheme,
      patchMotion,
      setVideo,
      videoUrl,
      setImage,
      imageUrl,
      applyPreset,
      save,
      reset,
    ],
  );

  const media = useMemo<LabMediaValue>(
    () => ({ imageUrl, videoUrl }),
    [imageUrl, videoUrl],
  );

  return (
    <LabContext.Provider value={value}>
      <LabMediaContext.Provider value={media}>{children}</LabMediaContext.Provider>
    </LabContext.Provider>
  );
}

export function useLabMedia(): LabMediaValue {
  return useContext(LabMediaContext);
}

export function useLab(): LabContextValue {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error("useLab must be used inside <LabProvider>");
  return ctx;
}
