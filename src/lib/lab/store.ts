import "server-only";
import { kvGet, kvSet } from "@/lib/app-db";
import {
  DEFAULT_LAB_CONFIG,
  LAB_KV_KEY,
  type LabConfig,
  normalizeLabConfig,
} from "./config";

export function readLabConfig(): LabConfig {
  try {
    const row = kvGet(LAB_KV_KEY);
    if (!row) return DEFAULT_LAB_CONFIG;
    return normalizeLabConfig(JSON.parse(row.value));
  } catch {
    return DEFAULT_LAB_CONFIG;
  }
}

export function writeLabConfig(input: unknown): LabConfig {
  const config = normalizeLabConfig(input);
  kvSet(LAB_KV_KEY, JSON.stringify(config));
  return config;
}

export function resetLabConfig(): LabConfig {
  kvSet(LAB_KV_KEY, JSON.stringify(DEFAULT_LAB_CONFIG));
  return DEFAULT_LAB_CONFIG;
}
