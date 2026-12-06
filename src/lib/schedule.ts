/** Pure schedule math: the sensor's `entries` attribute in, "what's next" out. Kept independent
 * of the entity/attribute plumbing so the midnight-wraparound logic can be unit tested directly
 * against plain objects.
 */

import type { HassEntityState } from "../types";

export interface ScheduleEntry {
  id: string;
  time: string; // "HH:MM", 24h
  amount_l: number;
  amount_r: number;
  enabled: boolean;
  /** ISO time of the real next feed: any skip is already counted past. Absent on an old
   * integration, in which case the next feed is worked out from `time` alone. */
  next_fire?: string | null;
  /** How many upcoming feeds are being skipped (0 or absent: none). */
  skip_left?: number;
  /** ISO times of the feeds being skipped, soonest first. */
  skipping?: (string | null)[];
  /** The most feeds one skip can cover. 0 or absent: the integration or the feeder is too old to
   * skip at all. Copied from the sensor's top-level `skip_max` by `scheduleEntriesFrom`. */
  skip_max?: number;
}

/** The schedule sensor's `entries` attribute as a list -- empty while the sensor is missing,
 * unavailable, or carries no list. Shared by the hero and the standalone schedule card. */
export function scheduleEntriesFrom(state: HassEntityState | undefined): ScheduleEntry[] {
  const entries = state?.attributes?.entries;
  if (!Array.isArray(entries)) return [];
  const skipMax = Number(state?.attributes?.skip_max);
  if (!(skipMax > 0)) return entries as ScheduleEntry[];
  // The sensor reports "can this feeder skip" once, for the whole schedule; each entry carries
  // it so the rows and the form need no extra wiring. Memoised so an unchanged sensor keeps the
  // same list (and Lit skips re-rendering it).
  const cached = withSkipMax.get(entries);
  if (cached && cached.skipMax === skipMax) return cached.list;
  const list = (entries as ScheduleEntry[]).map((entry) => ({ ...entry, skip_max: skipMax }));
  withSkipMax.set(entries, { skipMax, list });
  return list;
}

const withSkipMax = new WeakMap<object, { skipMax: number; list: ScheduleEntry[] }>();

export interface NextScheduled {
  entry: ScheduleEntry;
  minutesUntil: number;
  /** The exact next feed when the sensor reported it (skips counted past), else `null`. */
  at: Date | null;
}

/** Minutes since midnight for a validated "HH:MM" string. Exported: the entry-write path
 * (schedule dialog) needs the same parsing when sorting entries for display. */
export function parseTimeToMinutes(time: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) {
    throw new Error(`Invalid schedule time "${time}"`);
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) {
    throw new Error(`Invalid schedule time "${time}"`);
  }
  return hours * 60 + minutes;
}

/** The soonest enabled entry from `now`, wrapping past midnight. An entry at the current minute
 * counts as "next" (zero minutes away) rather than being pushed a full day out. When the sensor
 * reports an entry's real next feed (`next_fire`, which already counts skips past) that is used
 * as is; otherwise it is worked out from the clock time. Returns `null` when there is nothing
 * enabled to fire. */
export function nextScheduled(entries: ScheduleEntry[], now: Date): NextScheduled | null {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  let best: NextScheduled | null = null;
  for (const entry of entries) {
    if (!entry.enabled) continue;
    const reported = entry.next_fire ? new Date(entry.next_fire) : null;
    // A reported time already in the past is stale (the sensor has not caught up with a feed that
    // just happened); the clock time is the better guess then.
    const at = reported && reported.getTime() >= now.getTime() - 60_000 ? reported : null;
    const minutesUntil = at
      ? Math.max(0, Math.ceil((at.getTime() - now.getTime()) / 60_000))
      : (((parseTimeToMinutes(entry.time) - nowMinutes) % 1440) + 1440) % 1440;
    if (best === null || minutesUntil < best.minutesUntil) {
      best = { entry, minutesUntil, at };
    }
  }
  return best;
}

/** "HH:MM" rendered the way the user's browser writes clock times ("5:25 PM" in en-US, "17:25"
 * in en-GB) -- the same convention the timeline's timestamps already follow. */
export function formatClock(time: string, locale?: string): string {
  const minutes = parseTimeToMinutes(time);
  const date = new Date(2000, 0, 1, Math.floor(minutes / 60), minutes % 60);
  return date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
}

const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** The one-line summary shown on the card face: "Next feed 18:00, three a day", "All feeds
 * paused" when entries exist but none are enabled, or "No schedule set" when there are none at
 * all. The count is enabled entries only -- a paused entry doesn't actually feed anyone, so it
 * shouldn't count toward "how many times a day this happens". The next feed is the real one:
 * a skipped feed is not it, so after skipping today's noon feed the line says "tomorrow at
 * 12:00 PM"; feeds being skipped are counted on the end ("skipping 2"). */
export function scheduleSummary(entries: ScheduleEntry[], now: Date, locale?: string): string {
  if (entries.length === 0) {
    return "No schedule set";
  }
  const next = nextScheduled(entries, now);
  if (!next) {
    return "All feeds paused";
  }
  const enabled = entries.filter((entry) => entry.enabled);
  const countWord = COUNT_WORDS[enabled.length] ?? String(enabled.length);
  const when = next.at && dayWord(next.at, now, locale) !== "today" ? whenLabel(next.at, now, locale) : formatClock(next.entry.time, locale);
  const skipping = enabled.reduce((sum, entry) => sum + (entry.skip_left ?? 0), 0);
  return `Next feed ${when}, ${countWord} a day${skipping > 0 ? `, skipping ${skipping}` : ""}`;
}

/** The most portions one hopper can be given in a single scheduled feed -- the integration
 * accepts 0..50, but the feeder's own stepper (`kibble-settings-dialog`, the schedule card's
 * `max_amount`) stops at 20, and one scheduled feed has no business exceeding it. */
export const MAX_SCHEDULE_PORTIONS = 20;

function portionsWord(count: number): string {
  return count === 1 ? "1 portion" : `${count} portions`;
}

/** The hopper's own name for the editor and its labels: the operator's food name once set,
 * else "Hopper N". */
export function hopperLabel(index: 1 | 2, food: string | null | undefined): string {
  const name = food?.trim();
  return name ? name : `Hopper ${index}`;
}

/** What one single-bin feed puts in the bowl: both dispensers run into the same bin, so the two
 * sides add up (the same total `coordinator.async_set_single_hopper` keeps when the divider
 * comes out). The card itself only ever writes `(n, 0)` in this mode, so for its own entries
 * this is just `amount_l`. */
export function singleEntryPortions(entry: Pick<ScheduleEntry, "amount_l" | "amount_r">): number {
  return entry.amount_l + entry.amount_r;
}

/** The single bin's name for the editor's stepper: the food named for hopper 1, else "Portions". */
export function singleAmountName(food1: string | null | undefined): string {
  return food1?.trim() || "Portions";
}

/** One schedule entry's amount, as the expanded schedule shows it. The values are PORTIONS (the
 * services call them `hopper1_g`/`hopper2_g` for historical reasons, but nothing is weighed).
 * In dual mode each hopper keeps its own number, headed by its food name ("Kibble 3",
 * "Freeze-dried 2 + Kibble 1"); a side at zero gives nothing, so it is left out rather than
 * printed as "Freeze-dried 0". With the divider out there is one bin, so showing two numbers
 * would imply a second dispenser that no longer exists: one figure, the whole serving
 * (`singleEntryPortions`), is what lands in the bowl. */
export function entryAmountsLabel(
  entry: Pick<ScheduleEntry, "amount_l" | "amount_r">,
  single: boolean,
  food1?: string | null,
  food2?: string | null,
): string {
  if (single) return portionsWord(singleEntryPortions(entry));
  const parts: string[] = [];
  if (entry.amount_l > 0) parts.push(`${hopperLabel(1, food1)} ${entry.amount_l}`);
  if (entry.amount_r > 0) parts.push(`${hopperLabel(2, food2)} ${entry.amount_r}`);
  return parts.length > 0 ? parts.join(" + ") : "No food";
}

/** Entries in clock order. Compares minutes, not strings: "9:00" must sort before "10:00". */
export function sortScheduleEntries(entries: readonly ScheduleEntry[]): ScheduleEntry[] {
  return [...entries].sort((a, b) => parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time));
}

/** What the editor's form holds: a clock time ("" while the picker is cleared) plus portions per
 * hopper. Hopper 1 is `amount_l`, hopper 2 `amount_r`, as on the schedule sensor. */
export interface ScheduleDraft {
  time: string;
  amount_l: number;
  amount_r: number;
}

/** A new feed starts at noon with one portion from hopper 1 (the one bin, with the divider out)
 * -- a valid, harmless draft the person adjusts, rather than an empty form that cannot be saved. */
export const NEW_DRAFT: ScheduleDraft = { time: "12:00", amount_l: 1, amount_r: 0 };

/** The form's starting draft for an existing entry. With the divider out the whole serving sits
 * on hopper 1 (`singleEntryPortions`, kept within the stepper's range), so a legacy split
 * entry opens as the one number it actually serves. */
export function draftFromEntry(entry: Pick<ScheduleEntry, "time" | "amount_l" | "amount_r">, single: boolean): ScheduleDraft {
  const time = entry.time.padStart(5, "0");
  if (single) return { time, amount_l: Math.min(singleEntryPortions(entry), MAX_SCHEDULE_PORTIONS), amount_r: 0 };
  return { time, amount_l: entry.amount_l, amount_r: entry.amount_r };
}

/** The draft after a stepper moved. With the divider out there is one stepper, and hopper 2
 * stays at zero: dispenser 1 alone serves the single bin, so any amount on side 2 would be
 * served on top of the chosen portions. */
export function draftWithAmount(draft: ScheduleDraft, side: "amount_l" | "amount_r", value: number, single: boolean): ScheduleDraft {
  return single ? { ...draft, amount_l: value, amount_r: 0 } : { ...draft, [side]: value };
}

/** Why a draft cannot be saved, in words for the person editing, or `null` when it can. */
export function draftProblem(draft: ScheduleDraft): string | null {
  if (!/^\d{1,2}:\d{2}$/.test(draft.time.trim())) return "Pick a time";
  try {
    parseTimeToMinutes(draft.time);
  } catch {
    return "Pick a time";
  }
  for (const amount of [draft.amount_l, draft.amount_r]) {
    if (!Number.isInteger(amount) || amount < 0 || amount > MAX_SCHEDULE_PORTIONS) {
      return `Portions go from 0 to ${MAX_SCHEDULE_PORTIONS}`;
    }
  }
  if (draft.amount_l === 0 && draft.amount_r === 0) return "Pick at least one portion";
  return null;
}

/** "HH:MM" (the sensor's and the time picker's shape) as the services' "HH:MM:SS". */
export function toServiceTime(time: string): string {
  const minutes = parseTimeToMinutes(time);
  const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
  const mm = String(minutes % 60).padStart(2, "0");
  return `${hh}:${mm}:00`;
}

/** One row of `kibble.schedule_set`'s table. `entry_id` is absent for a new row (the agent mints
 * it); the `_g` names are the service's, the values are portions. */
export interface ScheduleWriteEntry {
  entry_id?: string;
  time: string;
  hopper1_g: number;
  hopper2_g: number;
  enabled: boolean;
}

/** Data for `kibble.schedule_add`: a new feed, enabled. */
export function scheduleAddData(deviceId: string, draft: ScheduleDraft): Record<string, unknown> {
  return {
    device_id: deviceId,
    time: toServiceTime(draft.time),
    hopper1_g: draft.amount_l,
    hopper2_g: draft.amount_r,
    enabled: true,
  };
}

/** The whole table for `kibble.schedule_set` after editing one entry. `schedule_set` replaces
 * everything, so every other entry is passed through exactly as it is now (same id, time,
 * amounts, enabled) and the edited one keeps its id and its on/paused state -- only its time
 * and amounts change. Throws when `entryId` is no longer in the table (someone removed it
 * meanwhile): writing the table then would silently resurrect nothing and drop the edit. */
export function scheduleSetEntries(entries: readonly ScheduleEntry[], entryId: string, draft: ScheduleDraft): ScheduleWriteEntry[] {
  if (!entries.some((entry) => entry.id === entryId)) {
    throw new Error("That feed was removed meanwhile. Reopen the schedule and try again.");
  }
  return entries.map((entry) =>
    entry.id === entryId
      ? { entry_id: entry.id, time: toServiceTime(draft.time), hopper1_g: draft.amount_l, hopper2_g: draft.amount_r, enabled: entry.enabled }
      : { entry_id: entry.id, time: toServiceTime(entry.time), hopper1_g: entry.amount_l, hopper2_g: entry.amount_r, enabled: entry.enabled },
  );
}

/** A rejected service call as one readable sentence. Home Assistant rejects with a plain
 * `{ code, message }` object over the websocket, an `Error` elsewhere. */
export function serviceErrorMessage(error: unknown): string {
  if (typeof error === "string" && error.trim()) return error.trim();
  if (typeof error === "object" && error !== null) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message.trim();
  }
  return "Home Assistant did not accept the change";
}

// --- skipping: "skip this feed the next N times" ------------------------------------------------
//
// The feeder does the skipping (it holds the count, so it works with Home Assistant down); the
// card only asks, and shows what the sensor reports. Everything here is the pure part: which
// feeds a skip would swallow, the sentence that says so, the draft a form holds, and the data
// `kibble.schedule_skip` is sent. Feeds are daily, so "the Nth feed" is `first` plus N-1 days.

const DAY_MS = 86_400_000;

/** Whole calendar days from `from`'s date to `to`'s date in local time. Counted on the date
 * parts, not on milliseconds, so a clock change never makes a day 23 or 25 hours long. */
function calendarDaysBetween(from: Date, to: Date): number {
  return Math.round(
    (Date.UTC(to.getFullYear(), to.getMonth(), to.getDate()) - Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())) / DAY_MS,
  );
}

/** `date` moved by whole days at the same clock time. */
export function feedAfter(date: Date, days: number): Date {
  const moved = new Date(date);
  moved.setDate(moved.getDate() + days);
  return moved;
}

/** "YYYY-MM-DD" in local time: the shape a date picker's value has. */
export function dateInputValue(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${mm}-${dd}`;
}

/** A date picker's value as local midnight, or `null` while it is empty or not a real date. */
export function parseDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return dateInputValue(date) === value.trim() ? date : null;
}

/** "today", "tomorrow", the weekday within the next week ("Sat"), else the date ("Dec 14"). */
export function dayWord(date: Date, now: Date, locale?: string): string {
  const days = calendarDaysBetween(now, date);
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  if (days > 1 && days < 7) return date.toLocaleDateString(locale, { weekday: "short" });
  return date.toLocaleDateString(locale, { month: "short", day: "numeric" });
}

/** "tomorrow at 12:00 PM", "Sat at 12:00 AM": one feed's moment, in the viewer's own format. */
export function whenLabel(date: Date, now: Date, locale?: string): string {
  return `${dayWord(date, now, locale)} at ${date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })}`;
}

/** The entry's feeds-to-skip count, 0 when none. */
export function skipLeft(entry: Pick<ScheduleEntry, "skip_left">): number {
  return entry.skip_left && entry.skip_left > 0 ? entry.skip_left : 0;
}

/** Whether skipping can be offered for an entry, and if not, why -- so the form can say so
 * instead of showing a control that cannot work. */
export type SkipAvailability = { kind: "unsupported" } | { kind: "paused" } | { kind: "ready"; max: number };

export function skipAvailability(entry: Pick<ScheduleEntry, "enabled" | "skip_max">): SkipAvailability {
  if (!entry.skip_max || entry.skip_max <= 0) return { kind: "unsupported" };
  if (!entry.enabled) return { kind: "paused" };
  return { kind: "ready", max: entry.skip_max };
}

/** The first feed a new skip would swallow: while one is already running its own first skipped
 * feed (so changing the number keeps counting from the same place), otherwise the next feed the
 * sensor reports, otherwise the next time the clock hits the entry's time. */
export function firstSkippableFeed(entry: ScheduleEntry, now: Date): Date {
  for (const iso of [entry.skipping?.[0], skipLeft(entry) === 0 ? entry.next_fire : null]) {
    const date = iso ? new Date(iso) : null;
    if (date && !Number.isNaN(date.getTime())) return date;
  }
  const minutes = parseTimeToMinutes(entry.time);
  const date = new Date(now);
  date.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  return date.getTime() < now.getTime() ? feedAfter(date, 1) : date;
}

/** What the skip block of the form holds: skip a number of feeds, or every feed until a date
 * (the feeds resume ON that date). The two views are kept in step, so flipping between them
 * shows the same skip. */
export interface SkipDraft {
  mode: "count" | "until";
  count: number;
  until: string;
}

/** The date feeds resume on after skipping `count` feeds from `first`, as a date picker's value. */
export function untilForCount(first: Date, count: number): string {
  return dateInputValue(feedAfter(first, count));
}

/** A new draft: the entry's running skip, or one feed. */
export function initialSkipDraft(entry: ScheduleEntry, now: Date): SkipDraft {
  const count = skipLeft(entry) || 1;
  return { mode: "count", count, until: untilForCount(firstSkippableFeed(entry, now), count) };
}

/** How many feeds the draft skips, or `null` when it is not a usable skip. `max` is the most
 * feeds the feeder allows; a date resumes feeds on that day, so it must be after `first`'s day. */
export function skipDraftCount(draft: SkipDraft, first: Date, max: number): number | null {
  const count = draft.mode === "count" ? draft.count : (() => {
    const until = parseDateInput(draft.until);
    return until ? calendarDaysBetween(first, until) : NaN;
  })();
  return Number.isInteger(count) && count >= 1 && count <= max ? count : null;
}

/** Why the draft cannot be applied, in words for the person, or `null` when it can. */
export function skipDraftProblem(draft: SkipDraft, first: Date, max: number): string | null {
  if (skipDraftCount(draft, first, max) !== null) return null;
  if (draft.mode === "count") return `Skip from 1 to ${max} feeds`;
  const until = parseDateInput(draft.until);
  if (!until) return "Pick the date feeding starts again";
  return calendarDaysBetween(first, until) < 1 ? "Pick a day after the next feed" : `Pick a date within ${max} days of the next feed`;
}

/** The earliest and latest dates the date picker offers, as picker values. */
export function untilBounds(first: Date, max: number): { min: string; max: string } {
  return { min: untilForCount(first, 1), max: untilForCount(first, max) };
}

/** The same skip seen through the other view when the person flips between "next feeds" and
 * "until a date". A value that is not a usable skip is left alone. */
export function switchSkipMode(draft: SkipDraft, mode: SkipDraft["mode"], first: Date, max: number): SkipDraft {
  if (mode === draft.mode) return draft;
  const count = skipDraftCount(draft, first, max);
  if (count === null) return { ...draft, mode };
  return { mode, count, until: untilForCount(first, count) };
}

function listWords(items: string[]): string {
  return items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Which feeds a skip covers and when feeding carries on: "Skips today and tomorrow at 12:00 PM.
 * Feeds again Sat at 12:00 PM." Up to three days are named; a longer skip gives its first and
 * last day. `resume` is the real next feed when the sensor reports it, else one day after the
 * last skipped one. */
export function skipSentence(first: Date, count: number, now: Date, locale?: string, resume?: Date | null): string {
  const last = feedAfter(first, count - 1);
  const what =
    count <= 3
      ? `${listWords(Array.from({ length: count }, (_, i) => dayWord(feedAfter(first, i), now, locale)))} at ${clockOf(first, locale)}`
      : `${count} feeds, from ${dayWord(first, now, locale)} to ${dayWord(last, now, locale)}`;
  return `Skips ${what}. Feeds again ${whenLabel(resume ?? feedAfter(first, count), now, locale)}.`;
}

function clockOf(date: Date, locale?: string): string {
  return date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
}

/** An entry's running skip as the list row shows it, or `null` when it is not skipping. */
export function skipRowLabel(entry: ScheduleEntry, now: Date, locale?: string): { title: string; detail: string | null } | null {
  const left = skipLeft(entry);
  if (!entry.enabled || left === 0) return null;
  const next = entry.next_fire ? new Date(entry.next_fire) : null;
  return {
    title: left === 1 ? "Skipping the next feed" : `Skipping the next ${left} feeds`,
    detail: next && !Number.isNaN(next.getTime()) ? `Feeds again ${whenLabel(next, now, locale)}` : null,
  };
}

/** Data for `kibble.schedule_skip`: the feeder takes either a number of feeds or a resume date,
 * never both. */
export function skipRequestData(deviceId: string, entryId: string, draft: SkipDraft): Record<string, unknown> {
  return draft.mode === "count"
    ? { device_id: deviceId, entry_id: entryId, count: draft.count }
    : { device_id: deviceId, entry_id: entryId, until: draft.until };
}

/** Data that stops a running skip (the feeder's count goes back to zero). */
export function skipCancelData(deviceId: string, entryId: string): Record<string, unknown> {
  return { device_id: deviceId, entry_id: entryId, count: 0 };
}
