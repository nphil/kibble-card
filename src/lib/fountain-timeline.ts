/** Pure presentation & hydration math for the Kibble Fountain activity log card.
 *
 * Mirrors `src/lib/timeline.ts` (the feeder's Events card) so both dashboards share the exact
 * same calm chronological rail, day grouping, cat-color conventions, and plain-language copy —
 * adapted to drinking sessions, hydration estimates, and OneWay flush/refill/drain cycles.
 */

import type { Asset, TimelineEvent } from "../types";

export type FountainLogKind = "drink" | "visit" | "flush" | "refill" | "drain";
export type FountainLogFilter = "all" | "drinks" | "cycles";

export interface FountainLogEvent {
  uid: string;
  kind: FountainLogKind;
  start: number;
  end: number | null;
  /** Active seconds at the drinking tray (`bowl_s`); preferred over `end - start` for mL. */
  bowl_s?: number | null;
  open?: boolean;
  cat: string | null;
  /** Measured or estimated water volume consumed in milliliters (for `"drink"` events). */
  volumeMl?: number | null;
  /** True when `volumeMl` is estimated from drink duration rather than directly metered. */
  volumeEstimated?: boolean;
  /** Short human detail for maintenance cycles (e.g. "Manual flush", "Scheduled rinse"). */
  detail?: string | null;
  /** Optional photo crop/scene asset when backed by the live Kibble vision timeline. */
  thumb?: Asset | null;
  scene?: Asset | null;
}

export interface CatHydrationSummary {
  cat: string;
  drinks: number;
  totalSeconds: number;
  estimatedMl: number;
  estimated: boolean;
}

export interface FountainLogDay {
  key: string;
  label: string;
  events: FountainLogEvent[];
}

/** Typical feline lapping intake rate (~0.25 mL/sec of active drinking). Used only when the
 * fountain firmware has not reported a direct metered delta, and always prefixed with `~`. */
export const ESTIMATED_ML_PER_SECOND = 0.25;

export function eventDurationSeconds(event: Pick<FountainLogEvent, "start" | "end" | "open">): number | null {
  if (event.open || event.end == null || event.end <= event.start) return null;
  return Math.max(1, Math.round(event.end - event.start));
}

/** Active lapping seconds for a closed drinking event: prefers `bowl_s` when reported and > 0,
 * falling back to `end - start` only for legacy events that predate `bowl_s`. */
export function activeDrinkSeconds(
  event: Pick<FountainLogEvent, "start" | "end" | "open" | "bowl_s">,
): number | null {
  if (event.open) return null;
  if (typeof event.bowl_s === "number" && Number.isFinite(event.bowl_s) && event.bowl_s > 0) {
    return Math.max(1, Math.round(event.bowl_s));
  }
  return eventDurationSeconds(event);
}

export function estimateDrinkMl(
  durationSeconds: number | null,
  explicitMl?: number | null,
  bowlS?: number | null,
): { ml: number | null; estimated: boolean } {
  if (typeof explicitMl === "number" && Number.isFinite(explicitMl) && explicitMl > 0) {
    return { ml: Math.round(explicitMl), estimated: false };
  }
  const activeSec =
    typeof bowlS === "number" && Number.isFinite(bowlS) && bowlS > 0 ? bowlS : durationSeconds;
  if (activeSec === null || !Number.isFinite(activeSec) || activeSec <= 0) {
    return { ml: null, estimated: true };
  }
  const ml = Math.max(2, Math.round(activeSec * ESTIMATED_ML_PER_SECOND));
  return { ml, estimated: true };
}

export function formatDrinkDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  if (mins === 0) return `${rem} sec`;
  return rem === 0 ? `${mins} min` : `${mins} min ${rem} sec`;
}

export function formatVolume(ml: number, estimated: boolean): string {
  return `${estimated ? "~" : ""}${Math.round(ml)} mL`;
}

export function fountainEventTitle(event: Pick<FountainLogEvent, "kind" | "cat" | "open">): string {
  switch (event.kind) {
    case "drink":
      if (event.open) return event.cat ? `${event.cat} is drinking` : "Someone is drinking";
      return event.cat ? `${event.cat} drank` : "Who was here?";
    case "visit":
      if (event.open) return event.cat ? `${event.cat} is here` : "Someone is here";
      return event.cat ? `${event.cat} came by` : "Who was here?";
    case "flush":
      return "Flushed the tray";
    case "refill":
      return "Refilled the tray";
    case "drain":
      return "Drained the tray";
  }
}

export function fountainEventVerb(event: Pick<FountainLogEvent, "kind" | "open">): string {
  if (event.kind === "drink") return event.open ? "is drinking" : "drank";
  return event.open ? "is here" : "came by";
}

export function fountainEventMeta(event: FountainLogEvent): string | null {
  if (event.kind === "drink") {
    if (event.open) return "Drinking now";
    const dur = activeDrinkSeconds(event);
    const vol = estimateDrinkMl(eventDurationSeconds(event), event.volumeMl, event.bowl_s);
    const parts: string[] = [];
    if (dur !== null) parts.push(`for ${formatDrinkDuration(dur)}`);
    if (vol.ml !== null) parts.push(formatVolume(vol.ml, event.volumeEstimated ?? vol.estimated));
    return parts.length > 0 ? parts.join(" · ") : null;
  }
  if (event.kind === "visit") {
    if (event.open) return "At the fountain";
    return event.detail ?? "Checked the tray";
  }
  if (event.detail) return event.detail;
  if (event.kind === "flush") return "Fresh OneWay rinse";
  if (event.kind === "refill") return "Topped up from clean tank";
  if (event.kind === "drain") return "Emptied into waste tank";
  return null;
}

export function filterFountainEvents(
  events: readonly FountainLogEvent[],
  filter: FountainLogFilter,
): FountainLogEvent[] {
  if (filter === "all") return [...events];
  if (filter === "drinks") {
    return events.filter((e) => e.kind === "drink" || e.kind === "visit");
  }
  return events.filter((e) => e.kind === "flush" || e.kind === "refill" || e.kind === "drain");
}

function localDayKey(unixSeconds: number): string {
  const d = new Date(unixSeconds * 1000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function dayLabelFor(unixSeconds: number, now: Date, locale?: string): string {
  const d = new Date(unixSeconds * 1000);
  const midnight = (v: Date) => new Date(v.getFullYear(), v.getMonth(), v.getDate()).getTime();
  const diffDays = Math.round((midnight(now) - midnight(d)) / 86_400_000);
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return d.toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" });
}

export function groupFountainEventsByDay(
  events: readonly FountainLogEvent[],
  now = new Date(),
  locale?: string,
): FountainLogDay[] {
  const days: FountainLogDay[] = [];
  const byKey = new Map<string, FountainLogDay>();
  for (const ev of events) {
    const key = localDayKey(ev.start);
    let bucket = byKey.get(key);
    if (!bucket) {
      bucket = { key, label: dayLabelFor(ev.start, now, locale), events: [] };
      byKey.set(key, bucket);
      days.push(bucket);
    }
    bucket.events.push(ev);
  }
  return days;
}

/** Per-cat hydration summary for today's completed drinking sessions. */
export function summarizeHydrationToday(
  events: readonly FountainLogEvent[],
  now = new Date(),
): CatHydrationSummary[] {
  const todayKey = localDayKey(now.getTime() / 1000);
  const byCat = new Map<string, CatHydrationSummary>();
  for (const ev of events) {
    if (ev.kind !== "drink" || ev.open || !ev.cat) continue;
    if (localDayKey(ev.start) !== todayKey) continue;
    const dur = activeDrinkSeconds(ev) ?? 0;
    const vol = estimateDrinkMl(eventDurationSeconds(ev), ev.volumeMl, ev.bowl_s);
    const prev = byCat.get(ev.cat) ?? {
      cat: ev.cat,
      drinks: 0,
      totalSeconds: 0,
      estimatedMl: 0,
      estimated: false,
    };
    prev.drinks += 1;
    prev.totalSeconds += dur;
    prev.estimatedMl += vol.ml ?? 0;
    prev.estimated = prev.estimated || (ev.volumeEstimated ?? vol.estimated);
    byCat.set(ev.cat, prev);
  }
  return [...byCat.values()].sort((a, b) => b.estimatedMl - a.estimatedMl || a.cat.localeCompare(b.cat));
}

/** Convert a live Kibble backend `TimelineEvent` from a fountain config entry into a
 * `FountainLogEvent` (on `w7h`, active drinking tracks map cleanly onto `"drink"`). */
export function fromKibbleTimelineEvent(event: TimelineEvent): FountainLogEvent {
  const kind: FountainLogKind =
    event.kind === "eat" ? "drink" : event.kind === "feed" ? "flush" : "visit";
  const dur =
    !event.open && event.end != null && event.end > event.start
      ? Math.round(event.end - event.start)
      : null;
  const bowlS =
    !event.open && typeof event.bowl_s === "number" && Number.isFinite(event.bowl_s) && event.bowl_s > 0
      ? event.bowl_s
      : null;
  const vol = kind === "drink" ? estimateDrinkMl(dur, null, bowlS) : { ml: null, estimated: true };
  return {
    uid: event.uid,
    kind,
    start: event.start,
    end: event.end,
    bowl_s: event.bowl_s ?? null,
    open: event.open,
    cat: event.cat,
    volumeMl: vol.ml,
    volumeEstimated: vol.estimated,
    thumb: event.thumb,
    scene: event.scene,
  };
}
