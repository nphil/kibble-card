/** Pure presentation, hydration ring math, and live-watch helpers for `kibble-cat-health-card`.
 *
 * Kept DOM-free so every status priority, ring arc calculation, copy rule, and HA entity watch
 * key is directly unit-testable in Bun.
 */

import type { HomeAssistant, HouseholdCatStats, KibbleCatHealthCardConfig } from "../types";
import { catColorAt } from "../styles/tokens";
import { relativeTimeCompact } from "./relative-time";
import { timeLabel } from "./timeline";

export const DEFAULT_DAILY_WATER_GOAL_ML = 200;

export type CatPortraitKind = "kitty" | "pancake" | "generic";

export type CatStatusTone = "drinking" | "eating" | "present" | "idle";

export interface CatStatusBadge {
  label: string;
  tone: CatStatusTone;
  live: boolean;
}

export interface HydrationRingMetrics {
  circumference: number;
  dashOffset: number;
  /** 0..100 clamped arc fill percentage. */
  fillPct: number;
  /** Non-negative rounded percentage for display (may exceed 100 when over goal). */
  displayPct: number;
}

export interface NutritionSummary {
  headline: string;
  detail: string | null;
}

/** Pick which bespoke vector portrait to render for a cat name. */
export function catPortraitKind(name: string): CatPortraitKind {
  const normalized = name.trim().toLowerCase();
  if (normalized === "kitty") return "kitty";
  if (normalized === "pancake") return "pancake";
  return "generic";
}

const SAFE_COLOR_RE = /^(#[0-9a-f]{3,8}|rgb\([^)]+\)|rgba\([^)]+\)|hsl\([^)]+\)|hsla\([^)]+\)|var\(--[a-z0-9_-]+(?:,\s*[^)]+)?\))$/i;

/** Validate an incoming cat accent color (CSS string or Kibble palette index) before placing it into CSS/SVG attributes. */
export function safeCatColor(color: string | number | null | undefined, index: number): string {
  if (typeof color === "number" && Number.isFinite(color)) {
    return catColorAt(color);
  }
  if (typeof color === "string") {
    const trimmed = color.trim();
    if (trimmed && SAFE_COLOR_RE.test(trimmed)) return trimmed;
  }
  return catColorAt(index);
}

/** Highest-priority live status pill for a cat card. */
export function catStatusBadge(
  cat: Pick<HouseholdCatStats, "drinking_now" | "eating_now" | "present" | "last_seen">,
  now: Date,
): CatStatusBadge {
  if (cat.drinking_now) {
    return { label: "Drinking now", tone: "drinking", live: true };
  }
  if (cat.eating_now) {
    return { label: "Eating now", tone: "eating", live: true };
  }
  if (cat.present) {
    return { label: "Here now", tone: "present", live: true };
  }
  if (typeof cat.last_seen === "number" && Number.isFinite(cat.last_seen) && cat.last_seen > 0) {
    return {
      label: `Seen ${relativeTimeCompact(new Date(cat.last_seen * 1000), now)}`,
      tone: "idle",
      live: false,
    };
  }
  return { label: "Not seen yet", tone: "idle", live: false };
}

/** SVG circle stroke-dasharray/offset geometry for the hydration progress ring. */
export function hydrationRingMetrics(pct: number, radius = 25): HydrationRingMetrics {
  const safePct = Number.isFinite(pct) && pct > 0 ? pct : 0;
  const fillPct = Math.min(100, safePct);
  const displayPct = Math.round(safePct);
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - fillPct / 100);
  return { circumference, dashOffset, fillPct, displayPct };
}

/** Format today's hydration intake and daily goal in plain language. */
export function formatHydrationGoal(
  waterMl: number,
  goalMl: number,
): { amountText: string; goalText: string } {
  const safeMl = Number.isFinite(waterMl) && waterMl > 0 ? Math.round(waterMl) : 0;
  const safeGoal =
    Number.isFinite(goalMl) && goalMl > 0 ? Math.round(goalMl) : DEFAULT_DAILY_WATER_GOAL_ML;
  return {
    amountText: safeMl > 0 ? `~${safeMl} mL` : "0 mL",
    goalText: `/ ${safeGoal} mL`,
  };
}

/** Secondary line under today's water intake (e.g. "3 drinks · last at 8:49 PM" or "No drinks yet today"). */
export function formatHydrationSubtitle(
  cat: Pick<HouseholdCatStats, "drinks_today" | "last_drink">,
  locale?: string,
): string {
  const drinks = Number.isFinite(cat.drinks_today) && cat.drinks_today > 0 ? Math.round(cat.drinks_today) : 0;
  if (drinks === 0) return "No drinks yet today";
  const countWord = `${drinks} drink${drinks === 1 ? "" : "s"}`;
  if (typeof cat.last_drink === "number" && Number.isFinite(cat.last_drink) && cat.last_drink > 0) {
    return `${countWord} · last at ${timeLabel(cat.last_drink, locale)}`;
  }
  return `${countWord} today`;
}

/** Format active daily eating time cleanly (e.g. "45 sec eating" or "3 min eating"). */
export function formatEatingDuration(seconds: number): string | null {
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  const rounded = Math.round(seconds);
  if (rounded < 60) return `${rounded} sec eating`;
  const mins = Math.round(rounded / 60);
  return `${mins} min eating`;
}

/** Structured copy for the warm-amber nutrition block. */
export function formatNutritionSummary(
  cat: Pick<HouseholdCatStats, "meals_today" | "eat_s_today" | "last_meal">,
  now: Date,
): NutritionSummary {
  const meals = Number.isFinite(cat.meals_today) && cat.meals_today > 0 ? Math.round(cat.meals_today) : 0;
  const detail =
    typeof cat.last_meal === "number" && Number.isFinite(cat.last_meal) && cat.last_meal > 0
      ? `Last meal ${relativeTimeCompact(new Date(cat.last_meal * 1000), now)}`
      : null;

  if (meals === 0) {
    return { headline: "No meals yet today", detail };
  }
  const mealWord = `${meals} meal${meals === 1 ? "" : "s"} today`;
  const eatDur = formatEatingDuration(cat.eat_s_today);
  return {
    headline: eatDur ? `${mealWord} · ${eatDur}` : mealWord,
    detail,
  };
}

/** Build the WebSocket request payload for `kibble/household/stats`. */
export function buildHouseholdStatsMessage(
  config?: Pick<KibbleCatHealthCardConfig, "daily_water_goal_ml">,
): Record<string, unknown> {
  const msg: Record<string, unknown> = { type: "kibble/household/stats" };
  const goal = config?.daily_water_goal_ml;
  if (typeof goal === "number" && Number.isFinite(goal) && goal > 0) {
    msg.daily_water_goal_ml = Math.round(goal);
  }
  return msg;
}

const WATCH_TRANSLATION_KEYS = new Set([
  "present",
  "eating",
  "drinking",
  "fountain_drinking",
  "meals_today",
  "last_seen_pet",
  "last_detection",
]);

const WATCH_SUFFIXES = [
  "_present",
  "_eating",
  "_drinking",
  "_meals_today",
  "_last_seen_pet",
  "_last_detection",
];

function isWatchedHealthEntity(entityId: string, translationKey?: string | null): boolean {
  if (translationKey) {
    if (WATCH_TRANSLATION_KEYS.has(translationKey) || translationKey.endsWith("_present")) {
      return true;
    }
  }
  const dot = entityId.indexOf(".");
  const obj = dot >= 0 ? entityId.slice(dot + 1) : entityId;
  return WATCH_SUFFIXES.some((suffix) => obj.endsWith(suffix));
}

/** Deterministic state fingerprint across every Kibble presence/drinking/eating/meals entity so
 * the card triggers a debounced WS refresh only when a relevant Kibble state actually changes. */
export function kibbleHealthWatchKey(
  hass: Pick<HomeAssistant, "entities" | "states"> | undefined,
): string {
  if (!hass?.states) return "";
  const watchedIds: string[] = [];
  const entries = hass.entities ? Object.values(hass.entities) : [];
  if (entries.length > 0) {
    for (const entry of entries) {
      if (entry.platform !== "kibble" || entry.disabled_by) continue;
      if (isWatchedHealthEntity(entry.entity_id, entry.translation_key)) {
        watchedIds.push(entry.entity_id);
      }
    }
  } else {
    for (const entityId of Object.keys(hass.states)) {
      if (isWatchedHealthEntity(entityId, null)) {
        watchedIds.push(entityId);
      }
    }
  }
  watchedIds.sort();
  return watchedIds
    .map((id) => {
      const st = hass.states[id];
      return `${id}=${st?.state ?? ""}@${st?.last_updated ?? ""}`;
    })
    .join("|");
}
