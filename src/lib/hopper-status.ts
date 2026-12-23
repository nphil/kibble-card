/** Per-hopper display logic for the hero card's hopper chips, its art and the hopper sheet. Two
 * sources per hopper: `hopper_N_level` (empty / low / ok) decides the tone, and
 * `hopper_N_remaining` (portions left) says how much. On KibbleOS both come from one count: a
 * person says how full the hopper is and the feeder counts portions out of it, because its own
 * sensor says "ok" even when a hopper is bone dry (kibble docs/37-hopper-level.md). The stock
 * Petkit stack has the level only.
 */

import type { HassEntityState } from "../types";
import { relativeElapsed } from "./relative-time";

export type HopperLevel = "empty" | "low" | "ok";
export type HopperTone = "ok" | "low" | "empty" | "unknown";

export function parseHopperLevel(state: string | undefined): HopperLevel | null {
  return state === "empty" || state === "low" || state === "ok" ? state : null;
}

/** One hopper's `hopper_N_remaining` sensor, already parsed off its `HassEntityState`. Every
 * field is `null` until a person has said how full that hopper is. */
export interface HopperRemaining {
  portions: number | null;
  /** ISO 8601 time of that report. */
  filledAt: string | null;
  /** How full they said it was, 0-100. */
  filledPercent: number | null;
  portionsSince: number | null;
  /** Portions a completely full hopper holds. */
  capacity: number | null;
  /** `capacity` was measured by running this hopper empty, rather than PETKIT's own figure. */
  capacityLearned: boolean;
}

export function parseHopperRemaining(state: HassEntityState | undefined): HopperRemaining | null {
  if (!state) return null;
  const raw = state.state;
  const portions = raw === "unknown" || raw === "unavailable" || raw === "" ? null : Number(raw);
  const attrs = state.attributes ?? {};
  const num = (value: unknown): number | null => (typeof value === "number" ? value : null);
  return {
    portions: portions != null && Number.isFinite(portions) ? portions : null,
    filledAt: typeof attrs.filled_at === "string" ? attrs.filled_at : null,
    filledPercent: num(attrs.filled_percent),
    portionsSince: num(attrs.portions_since),
    capacity: num(attrs.capacity),
    capacityLearned: attrs.capacity_learned === true,
  };
}

/** Where a hopper starts to read "low", as a fraction of its height: the feeder's own 10 %
 * (`librefeed/daemon/src/hopper.rs`). The glyph draws it as a tick. */
export const HOPPER_LOW_LINE = 0.1;

/** What a level with no count behind it draws (the stock Petkit stack): "ok" is clearly stocked
 * without claiming how much. */
const STEP_FILL: Record<HopperLevel, number> = {
  empty: 0,
  low: 0.07,
  ok: 0.64,
};

/** The least a hopper that is not empty shows, so a nearly empty one never looks empty. */
const MIN_FILL = 0.03;

/** Full-word elapsed time ("just now" / "12 minutes ago" / "2 hours ago" / "2 days ago"), built
 * on the same minute/hour/day bucketing `relativeTimeCompact` uses elsewhere so the rounding
 * boundaries never drift between the two presentations. */
function agoSentence(from: Date, now: Date): string {
  const elapsed = relativeElapsed(from, now);
  if (elapsed.unit === "now") return "just now";
  const word = elapsed.unit === "minutes" ? "minute" : elapsed.unit === "hours" ? "hour" : "day";
  return `${elapsed.value} ${word}${elapsed.value === 1 ? "" : "s"} ago`;
}

/** One hopper's fully resolved view: what the glyph draws, the short word under it, and the
 * longer sentence a tap/hover reveals. `fillFraction` is `null` only for `tone === "unknown"`,
 * where the glyph draws an empty outline and a dash instead of guessing a level. */
export interface HopperView {
  /** `null` for the single combined hopper shown when the divider is removed. */
  index: 1 | 2 | null;
  level: HopperLevel | null;
  tone: HopperTone;
  /** Always short enough to leave the food's name room on a phone: "53%" / "Low" / "Empty" /
   * "Stocked" / "Unknown". */
  headline: string;
  fillFraction: number | null;
  /** The longer sentence a tap or hover reveals, e.g. "About 66 portions left. Filled to 55% 2
   * days ago, 3 portions since". `null` when there is nothing to add beyond the headline. */
  detail: string | null;
}

const portionCount = (n: number): string => `${n} portion${n === 1 ? "" : "s"}`;

/** "Filled to 55% 2 days ago, 3 portions since", or "Marked empty 2 days ago". */
function filledSentence(remaining: HopperRemaining, now: Date): string | null {
  const { filledAt, filledPercent, portionsSince } = remaining;
  const at = filledAt ? new Date(filledAt) : null;
  if (!at || Number.isNaN(at.getTime()) || filledPercent == null) return null;
  if (filledPercent === 0) return `Marked empty ${agoSentence(at, now)}`;
  const filled = `Filled ${filledPercent === 100 ? "" : `to ${filledPercent}% `}${agoSentence(at, now)}`;
  return portionsSince ? `${filled}, ${portionCount(portionsSince)} since` : filled;
}

/** Resolves one hopper's full display state. `level` decides the tone; `remaining` says how much
 * and since when. */
export function hopperView(index: 1 | 2 | null, level: HopperLevel | null, remaining: HopperRemaining | null, now: Date = new Date()): HopperView {
  if (level === null) {
    return { index, level: null, tone: "unknown", headline: "Unknown", fillFraction: null, detail: null };
  }
  const filled = remaining && filledSentence(remaining, now);
  const { portions = null, capacity = null } = remaining ?? {};
  if (level === "empty" || portions === null || !capacity) {
    const headline = { empty: "Empty", low: "Low", ok: "Stocked" }[level];
    return { index, level, tone: level, headline, fillFraction: STEP_FILL[level], detail: filled };
  }
  const share = Math.min(1, portions / capacity);
  const left = `About ${portionCount(portions)} left`;
  return {
    index,
    level,
    tone: level,
    headline: level === "low" ? "Low" : `${Math.round(share * 100)}%`,
    fillFraction: Math.max(MIN_FILL, share),
    detail: filled ? `${left}. ${filled}` : left,
  };
}

/** The tile's accessible name -- always states the plain tone in words, so a screen reader never
 * has to parse a number like "53%" to know whether that's good or bad news. */
export function hopperName(view: HopperView): string {
  return view.index === null ? "Hopper" : `Hopper ${view.index}`;
}

/** A hopper's own food name straight off its `text.*_hopper_N_food` entity's `HassEntityState`
 * -- `null` when the entity doesn't exist, hasn't reported (unavailable/unknown), or was left
 * blank. Every one of those means "unnamed," never an empty label. */
export function hopperFoodName(state: HassEntityState | undefined): string | null {
  if (!state || state.state === "unavailable" || state.state === "unknown") return null;
  const trimmed = state.state.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Picks the food name that belongs to one hopper view's index -- `null` for the single
 * combined tank (`index === null`), which has no per-side food to name. */
export function foodForHopper(index: 1 | 2 | null, food1: string | null, food2: string | null): string | null {
  if (index === 1) return food1;
  if (index === 2) return food2;
  return null;
}

/** The tile/row's *display* name: the hopper's own food name once dual mode has one set,
 * otherwise the plain `hopperName` fallback. The combined single-mode tank is never named --
 * one shared bin has nothing to distinguish. */
export function hopperDisplayName(view: HopperView, food: string | null): string {
  if (view.index === null) return hopperName(view);
  const trimmed = food?.trim();
  return trimmed ? trimmed : hopperName(view);
}

/** `food` is optional so every existing call site (aria labels that only ever cared about tone)
 * keeps working unchanged; a caller showing the food-aware display name passes it through so
 * the accessible name never drifts from what's actually on screen (WCAG "label in name"). */
export function hopperAriaLabel(view: HopperView, food: string | null = null): string {
  const name = hopperDisplayName(view, food);
  if (view.tone === "unknown") return `${name}: level unknown`;
  const base = `${name}: ${view.headline}`;
  return view.detail ? `${base}. ${view.detail}` : base;
}

/** The tanks the card shows: two when the divider is in, one "Hopper" when it is out. The single
 * bin feeds through hopper 1 alone, so hopper 1 is the side that counts it. */
export function hopperViews(
  single: boolean,
  level1: HopperLevel | null,
  level2: HopperLevel | null,
  remaining1: HopperRemaining | null,
  remaining2: HopperRemaining | null,
  now: Date = new Date(),
): HopperView[] {
  if (single) return [hopperView(null, level1, remaining1, now)];
  return [hopperView(1, level1, remaining1, now), hopperView(2, level2, remaining2, now)];
}
