import { describe, expect, test } from "bun:test";
import {
  firstSkippableFeed,
  initialSkipDraft,
  nextScheduled,
  scheduleEntriesFrom,
  scheduleSummary,
  skipAvailability,
  skipCancelData,
  skipDraftCount,
  skipDraftProblem,
  skipRequestData,
  skipRowLabel,
  skipSentence,
  switchSkipMode,
  untilBounds,
  untilForCount,
  type ScheduleEntry,
  type SkipDraft,
} from "../src/lib/schedule";
import { feedTitle, groupConsecutive } from "../src/lib/timeline";
import type { HassEntityState, TimelineEvent } from "../src/types";

// Local-time dates throughout: the card works in the viewer's own clock, so the tests build
// their dates the same way and hold in any time zone.
const NOON_TODAY = new Date(2026, 11, 5, 12, 0);
const NOW = new Date(2026, 11, 5, 10, 0);

function entry(overrides: Partial<ScheduleEntry> = {}): ScheduleEntry {
  return { id: "noon", time: "12:00", amount_l: 1, amount_r: 3, enabled: true, skip_max: 14, ...overrides };
}

describe("the next feed", () => {
  test("is the sensor's real next feed, so a skipped feed is not it", () => {
    const night = entry({ id: "night", time: "00:00", next_fire: new Date(2026, 11, 6, 0, 0).toISOString() });
    const noon = entry({ next_fire: new Date(2026, 11, 7, 12, 0).toISOString(), skip_left: 2 }); // noon today and tomorrow skipped
    const next = nextScheduled([noon, night], NOW);
    expect(next?.entry.id).toBe("night");
    expect(next?.minutesUntil).toBe(14 * 60);
  });

  test("falls back to the clock time when the sensor reports none, as before", () => {
    expect(nextScheduled([entry({ skip_max: undefined })], NOW)?.minutesUntil).toBe(120);
  });

  test("ignores a reported time that is already in the past", () => {
    const stale = entry({ next_fire: new Date(2026, 11, 5, 9, 0).toISOString() });
    expect(nextScheduled([stale], NOW)?.minutesUntil).toBe(120);
  });

  test("the card face names the day when the next feed is not today, and counts the skips", () => {
    const skipping = entry({ next_fire: new Date(2026, 11, 6, 12, 0).toISOString(), skip_left: 1 });
    expect(scheduleSummary([skipping], NOW, "en-US")).toMatch(/^Next feed tomorrow at .*12:00.*, one a day, skipping 1$/);
    const today = entry({ next_fire: NOON_TODAY.toISOString() });
    expect(scheduleSummary([today], NOW, "en-US")).toMatch(/^Next feed .*12:00.*, one a day$/);
  });
});

describe("scheduleEntriesFrom", () => {
  const attributes = { entries: [{ id: "a", time: "07:00", amount_l: 1, amount_r: 1, enabled: true }], skip_max: 14 };
  const state = (attrs: Record<string, unknown>) => ({ state: "x", attributes: attrs }) as unknown as HassEntityState;

  test("hands each entry the feeder's skip limit, and keeps the same list while nothing changes", () => {
    const first = scheduleEntriesFrom(state(attributes));
    expect(first[0]?.skip_max).toBe(14);
    expect(scheduleEntriesFrom(state(attributes))).toBe(first);
  });

  test("leaves entries without a limit when the integration or feeder cannot skip", () => {
    expect(scheduleEntriesFrom(state({ entries: attributes.entries }))[0]?.skip_max).toBeUndefined();
    expect(scheduleEntriesFrom(state({ ...attributes, skip_max: 0 }))[0]?.skip_max).toBeUndefined();
  });
});

describe("skipAvailability", () => {
  test("says why skipping cannot be offered", () => {
    expect(skipAvailability(entry({ skip_max: undefined }))).toEqual({ kind: "unsupported" });
    expect(skipAvailability(entry({ enabled: false }))).toEqual({ kind: "paused" });
    expect(skipAvailability(entry())).toEqual({ kind: "ready", max: 14 });
  });
});

describe("which feed a skip starts with", () => {
  test("is the sensor's next feed, or the running skip's own first feed", () => {
    expect(firstSkippableFeed(entry({ next_fire: NOON_TODAY.toISOString() }), NOW)).toEqual(NOON_TODAY);
    const running = entry({ skip_left: 2, skipping: [NOON_TODAY.toISOString(), new Date(2026, 11, 6, 12, 0).toISOString()], next_fire: new Date(2026, 11, 7, 12, 0).toISOString() });
    expect(firstSkippableFeed(running, NOW)).toEqual(NOON_TODAY);
  });

  test("is worked out from the clock time when nothing is reported, tomorrow if today's has passed", () => {
    expect(firstSkippableFeed(entry(), NOW)).toEqual(NOON_TODAY);
    expect(firstSkippableFeed(entry(), new Date(2026, 11, 5, 13, 0))).toEqual(new Date(2026, 11, 6, 12, 0));
  });
});

describe("the skip draft", () => {
  const first = NOON_TODAY;

  test("starts at one feed, or at the number already running", () => {
    expect(initialSkipDraft(entry({ next_fire: first.toISOString() }), NOW)).toEqual({ mode: "count", count: 1, until: "2026-12-06" });
    const running = entry({ skip_left: 3, skipping: [first.toISOString()] });
    expect(initialSkipDraft(running, NOW)).toMatchObject({ count: 3, until: "2026-12-08" });
  });

  test("a date is the day feeding starts again, so skipping until Monday from Saturday is two feeds", () => {
    const draft: SkipDraft = { mode: "until", count: 1, until: "2026-12-07" };
    expect(skipDraftCount(draft, first, 14)).toBe(2);
  });

  test("keeps the same skip when flipping between the two views", () => {
    const counted: SkipDraft = { mode: "count", count: 4, until: "" };
    const asDate = switchSkipMode(counted, "until", first, 14);
    expect(asDate).toEqual({ mode: "until", count: 4, until: "2026-12-09" });
    expect(switchSkipMode(asDate, "count", first, 14).count).toBe(4);
  });

  test("counts days on the calendar, so a clock change cannot move a feed to the wrong day", () => {
    const beforeSpringForward = new Date(2026, 2, 7, 12, 0);
    expect(untilForCount(beforeSpringForward, 3)).toBe("2026-03-10");
    expect(skipDraftCount({ mode: "until", count: 1, until: "2026-03-10" }, beforeSpringForward, 14)).toBe(3);
  });

  test("explains what is wrong instead of silently clamping", () => {
    expect(skipDraftProblem({ mode: "count", count: 0, until: "" }, first, 14)).toBe("Skip from 1 to 14 feeds");
    expect(skipDraftProblem({ mode: "count", count: 15, until: "" }, first, 14)).toBe("Skip from 1 to 14 feeds");
    expect(skipDraftProblem({ mode: "until", count: 1, until: "" }, first, 14)).toBe("Pick the date feeding starts again");
    expect(skipDraftProblem({ mode: "until", count: 1, until: "2026-12-05" }, first, 14)).toBe("Pick a day after the next feed");
    expect(skipDraftProblem({ mode: "until", count: 1, until: "2027-02-01" }, first, 14)).toBe("Pick a date within 14 days of the next feed");
    expect(skipDraftProblem({ mode: "count", count: 2, until: "" }, first, 14)).toBeNull();
  });

  test("the date picker only offers dates that make a valid skip", () => {
    expect(untilBounds(first, 14)).toEqual({ min: "2026-12-06", max: "2026-12-19" });
  });
});

describe("what the skip is called", () => {
  test("a short skip names each day it leaves out, the time once, and when feeding carries on", () => {
    expect(skipSentence(NOON_TODAY, 1, NOW, "en-US")).toMatch(/^Skips today at .*12:00.*\. Feeds again tomorrow at .*12:00.*\.$/);
    expect(skipSentence(NOON_TODAY, 3, NOW, "en-US")).toMatch(/^Skips today, tomorrow and \w{3} at .*12:00.*\. Feeds again \w{3} at .*12:00.*\.$/);
  });

  test("a long skip gives its first and last day, not a paragraph", () => {
    const sentence = skipSentence(NOON_TODAY, 6, NOW, "en-US");
    expect(sentence).toMatch(/^Skips 6 feeds, from today to \w{3}\. Feeds again /);
    expect(sentence).not.toContain(" and ");
  });

  test("uses the sensor's real next feed for when feeding carries on, when it reports one", () => {
    const resume = new Date(2026, 11, 9, 12, 0);
    const sentence = skipSentence(NOON_TODAY, 2, NOW, "en-US", resume);
    expect(sentence).toContain(`Feeds again ${resume.toLocaleDateString("en-US", { weekday: "short" })} at`);
  });

  test("the list row shows a running skip and nothing for a feed that is not skipping or is paused", () => {
    const next = new Date(2026, 11, 8, 12, 0).toISOString();
    expect(skipRowLabel(entry({ skip_left: 1, next_fire: next }), NOW, "en-US")?.title).toBe("Skipping the next feed");
    const row = skipRowLabel(entry({ skip_left: 3, next_fire: next }), NOW, "en-US");
    expect(row?.title).toBe("Skipping the next 3 feeds");
    expect(row?.detail).toMatch(/^Feeds again .* at .*12:00/);
    expect(skipRowLabel(entry(), NOW)).toBeNull();
    expect(skipRowLabel(entry({ enabled: false, skip_left: 2 }), NOW)).toBeNull();
  });
});

describe("what is sent to Home Assistant", () => {
  test("a count, or a date, never both", () => {
    expect(skipRequestData("dev", "noon", { mode: "count", count: 3, until: "2026-12-09" })).toEqual({ device_id: "dev", entry_id: "noon", count: 3 });
    expect(skipRequestData("dev", "noon", { mode: "until", count: 3, until: "2026-12-09" })).toEqual({ device_id: "dev", entry_id: "noon", until: "2026-12-09" });
  });

  test("cancelling is a count of zero, which must not be left out", () => {
    expect(skipCancelData("dev", "noon")).toEqual({ device_id: "dev", entry_id: "noon", count: 0 });
  });
});

describe("a skipped feed on the timeline", () => {
  function feedRow(uid: string, start: number, skipped: boolean): TimelineEvent {
    return {
      uid, kind: "feed", start, end: start, open: false, cat: null, identity: null, confidence: null, thumb: null, scene: null,
      before: null, after: null, sample_count: 0, session: null,
      feed: { portions: 4, scheduled: true, confirmed: !skipped, single: false, sides: skipped ? [] : [{ hopper: 1, portions: 4, food: null }], ...(skipped ? { skipped: true } : {}) },
    } as TimelineEvent;
  }

  test("is titled as skipped, not as food given", () => {
    expect(feedTitle(feedRow("s", 100, true))).toBe("Skipped the scheduled feed");
    expect(feedTitle(feedRow("f", 100, false))).toBe("Fed 4 portions from hopper 1");
  });

  test("never folds into a real feed that happened minutes apart", () => {
    const groups = groupConsecutive([feedRow("skipped", 1000, true), feedRow("real", 900, false)], 2000);
    expect(groups.map((group) => group.events.map((event) => event.uid))).toEqual([["skipped"], ["real"]]);
  });
});
