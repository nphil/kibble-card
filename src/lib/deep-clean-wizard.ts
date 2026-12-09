/** Pure state machine, progress ring math, safety interlocks, and formatting helpers for the
 * Boiling Water Deep Clean Wizard (`custom:kibble-deep-clean-card`).
 *
 * Grounded in the official PETKIT Eversweet Ultra AI (W7H) manual (pp. 16–17):
 *  - Boiling water goes directly into the stainless-steel water tray up to the MAX line
 *    (never into the plastic clean water tank).
 *  - Draining is safety-locked while water is hot (>= 45 °C / 113 °F) or circulating so
 *    boiling water never warps the plastic waste tank.
 *  - Sanitize phase circulates for 5:00 (300 s), followed by a 10:00 (600 s) cool-down.
 */

import type { EntityRegistryEntry } from "../types";
import type { DeepCleanStage, FountainSnapshot } from "./fountain-status";

export const DEEP_CLEAN_CIRCULATE_TOTAL_S = 300;
export const DEEP_CLEAN_COOLING_TOTAL_S = 600;
export const DEEP_CLEAN_HOT_TEMP_C = 45;
export const DEEP_CLEAN_START_MAX_TEMP_C = 48;

export type DeepCleanWizardStepId = "prep" | "draining" | "add_water" | "circulating" | "cooling";

export interface DeepCleanWizardStep {
  id: DeepCleanWizardStepId;
  title: string;
  shortLabel: string;
}

export const DEEP_CLEAN_STEPS: readonly DeepCleanWizardStep[] = [
  { id: "prep", title: "Prepare", shortLabel: "Prep" },
  { id: "draining", title: "Drain", shortLabel: "Drain" },
  { id: "add_water", title: "Pour", shortLabel: "Pour" },
  { id: "circulating", title: "Sanitize", shortLabel: "Sanitize" },
  { id: "cooling", title: "Cool & rinse", shortLabel: "Rinse" },
] as const;

export interface DeepCleanProgressRing {
  circumference: number;
  dashOffset: number;
  /** 0..100 integer completion percentage. */
  pct: number;
  /** Formatted `MM:SS` remaining clock text, or `--:--` when unknown. */
  clockText: string;
}

export interface DeepCleanStartGate {
  allowed: boolean;
  reason: string | null;
}

export interface FormattedTempResult {
  text: string;
  isHot: boolean;
}

export type DeepCleanStartSnapshot = Pick<
  FountainSnapshot,
  "online" | "trayInstalled" | "wasteTankInstalled" | "wasteLevel" | "waterTempC"
>;

/** Map the live HA `deep_clean_stage` plus the post-cooling `finishReady` latch to stepper index `0..4`. */
export function deepCleanStepIndex(stage: DeepCleanStage | undefined, finishReady = false): number {
  switch (stage) {
    case "draining":
      return 1;
    case "add_water":
      return 2;
    case "circulating":
      return 3;
    case "cooling":
      return 4;
    default:
      return finishReady ? 4 : 0;
  }
}

/** SVG circle dash geometry and `MM:SS` clock string for a deep-clean countdown dial. */
export function deepCleanProgressRing(
  remainingS: number | null | undefined,
  totalS: number,
  radius = 64,
): DeepCleanProgressRing {
  const safeRadius = Number.isFinite(radius) && radius > 0 ? radius : 64;
  const circumference = 2 * Math.PI * safeRadius;

  if (typeof remainingS !== "number" || !Number.isFinite(remainingS)) {
    return {
      circumference,
      dashOffset: circumference,
      pct: 0,
      clockText: "--:--",
    };
  }

  const clampedRem = Math.max(0, remainingS);
  const displaySec = Math.ceil(clampedRem);
  const mins = Math.floor(displaySec / 60);
  const secs = displaySec % 60;
  const clockText = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  if (!Number.isFinite(totalS) || totalS <= 0) {
    return {
      circumference,
      dashOffset: circumference,
      pct: 0,
      clockText,
    };
  }

  const boundedRem = Math.min(totalS, clampedRem);
  const progress = Math.max(0, Math.min(1, (totalS - boundedRem) / totalS));
  const pct = Math.round(progress * 100);
  const dashOffset = circumference * (1 - progress);

  return {
    circumference,
    dashOffset,
    pct,
    clockText,
  };
}

/** Pre-flight safety checks before starting a boiling-water deep clean. */
export function canStartDeepClean(snap: DeepCleanStartSnapshot): DeepCleanStartGate {
  if (!snap.online) {
    return { allowed: false, reason: "Fountain is offline" };
  }
  if (snap.trayInstalled === false) {
    return { allowed: false, reason: "Seat the metal water tray first" };
  }
  if (snap.wasteTankInstalled === false) {
    return { allowed: false, reason: "Seat the waste tank first" };
  }
  if (snap.wasteLevel === "full") {
    return { allowed: false, reason: "Empty the waste tank first" };
  }
  if (
    snap.waterTempC !== null &&
    Number.isFinite(snap.waterTempC) &&
    snap.waterTempC >= DEEP_CLEAN_START_MAX_TEMP_C
  ) {
    return { allowed: false, reason: "Water is still hot — wait for it to cool first" };
  }
  return { allowed: true, reason: null };
}

/** Format a °C water temperature into °F or °C and flag when it crosses the 45 °C (113 °F) hot threshold. */
export function formatTempFOrC(
  tempC: number | null | undefined,
  unit: "F" | "C" = "F",
): FormattedTempResult {
  if (typeof tempC !== "number" || !Number.isFinite(tempC)) {
    return { text: "—", isHot: false };
  }
  const isHot = tempC >= DEEP_CLEAN_HOT_TEMP_C;
  if (unit === "C") {
    return { text: `${tempC.toFixed(1)} °C`, isHot };
  }
  const f = (tempC * 9) / 5 + 32;
  return { text: `${Math.round(f)} °F`, isHot };
}

const FOUNTAIN_DISCOVERY_SUFFIXES = [
  "_start_boiling_water_deep_clean",
  "_fountain_deep_clean_start",
  "_fountain_activity",
  "_flush_tray",
  "_fountain_flush",
  "_fountain_clean_level",
  "_fountain_water_temperature",
] as const;

/** Auto-discover the fountain device_id from `hass.entities` when `device_id` is omitted in YAML. */
export function findFountainDeviceId(
  entities: Record<string, EntityRegistryEntry> | undefined,
): string | null {
  if (!entities) return null;
  let fallback: string | null = null;
  for (const entry of Object.values(entities)) {
    if (entry.disabled_by || !entry.device_id) continue;
    const tk = entry.translation_key ?? "";
    const id = entry.entity_id;
    if (
      tk === "fountain_deep_clean_start" ||
      tk === "fountain_activity" ||
      id.endsWith("_start_boiling_water_deep_clean") ||
      id.endsWith("_fountain_deep_clean_start")
    ) {
      return entry.device_id;
    }
    if (
      !fallback &&
      (tk.startsWith("fountain_") || FOUNTAIN_DISCOVERY_SUFFIXES.some((suffix) => id.endsWith(suffix)))
    ) {
      fallback = entry.device_id;
    }
  }
  return fallback;
}
