import { describe, expect, it } from "bun:test";
import {
  estimateDrinkMl,
  filterFountainEvents,
  formatDrinkDuration,
  fountainEventMeta,
  fountainEventTitle,
  fromKibbleTimelineEvent,
  groupFountainEventsByDay,
  summarizeHydrationToday,
  type FountainLogEvent,
} from "../src/lib/fountain-timeline";

const NOW = new Date("2026-12-08T18:00:00-05:00");
const TODAY = Math.floor(NOW.getTime() / 1000);
const YESTERDAY = TODAY - 86_400;

describe("fountain-timeline", () => {
  it("estimates drinking volume cleanly from duration and prefers explicit mL when given", () => {
    expect(estimateDrinkMl(80)).toEqual({ ml: 20, estimated: true });
    expect(estimateDrinkMl(4)).toEqual({ ml: 2, estimated: true });
    expect(estimateDrinkMl(80, 32)).toEqual({ ml: 32, estimated: false });
    expect(estimateDrinkMl(null)).toEqual({ ml: null, estimated: true });
  });

  it("formats durations, titles, and metadata for drinks, visits, and cycles", () => {
    expect(formatDrinkDuration(45)).toBe("45 sec");
    expect(formatDrinkDuration(120)).toBe("2 min");
    expect(formatDrinkDuration(95)).toBe("1 min 35 sec");

    const drink: FountainLogEvent = {
      uid: "d1",
      kind: "drink",
      start: TODAY - 600,
      end: TODAY - 520,
      cat: "Kitty",
    };
    expect(fountainEventTitle(drink)).toBe("Kitty drank");
    expect(fountainEventMeta(drink)).toBe("for 1 min 20 sec · ~20 mL");

    const liveDrink: FountainLogEvent = {
      uid: "d2",
      kind: "drink",
      start: TODAY - 15,
      end: null,
      open: true,
      cat: "Pancake",
    };
    expect(fountainEventTitle(liveDrink)).toBe("Pancake is drinking");
    expect(fountainEventMeta(liveDrink)).toBe("Drinking now");

    const flush: FountainLogEvent = {
      uid: "f1",
      kind: "flush",
      start: TODAY - 3600,
      end: TODAY - 3550,
      cat: null,
    };
    expect(fountainEventTitle(flush)).toBe("Flushed the tray");
    expect(fountainEventMeta(flush)).toBe("Fresh OneWay rinse");
  });

  it("summarizes today's per-cat hydration and ignores yesterday or open events", () => {
    const events: FountainLogEvent[] = [
      { uid: "1", kind: "drink", start: TODAY - 1000, end: TODAY - 920, cat: "Kitty" },
      { uid: "2", kind: "drink", start: TODAY - 2000, end: TODAY - 1940, cat: "Kitty" },
      { uid: "3", kind: "drink", start: TODAY - 1500, end: TODAY - 1420, cat: "Pancake", volumeMl: 24, volumeEstimated: false },
      { uid: "4", kind: "drink", start: TODAY - 20, end: null, open: true, cat: "Pancake" },
      { uid: "5", kind: "drink", start: YESTERDAY, end: YESTERDAY + 100, cat: "Kitty" },
      { uid: "6", kind: "flush", start: TODAY - 3000, end: TODAY - 2960, cat: null },
    ];
    const summary = summarizeHydrationToday(events, NOW);
    expect(summary).toEqual([
      { cat: "Kitty", drinks: 2, totalSeconds: 140, estimatedMl: 35, estimated: true },
      { cat: "Pancake", drinks: 1, totalSeconds: 80, estimatedMl: 24, estimated: false },
    ]);

    expect(filterFountainEvents(events, "drinks").map((e) => e.uid)).toEqual(["1", "2", "3", "4", "5"]);
    expect(filterFountainEvents(events, "cycles").map((e) => e.uid)).toEqual(["6"]);

    const days = groupFountainEventsByDay(events, NOW, "en-US");
    expect(days.map((d) => d.label)).toEqual(["Today", "Yesterday"]);
  });

  it("maps live Kibble backend timeline events onto fountain drinking/cycle kinds", () => {
    const mapped = fromKibbleTimelineEvent({
      uid: "ev-1",
      kind: "eat",
      start: TODAY - 200,
      end: TODAY - 140,
      open: false,
      cat: "Kitty",
      thumb: null,
      scene: null,
    } as never);
    expect(mapped.kind).toBe("drink");
    expect(mapped.volumeMl).toBe(15);
    expect(mapped.volumeEstimated).toBe(true);
  });

  it("prefers active bowl_s over total session end - start when computing drink volume", () => {
    // 180s total visit, 24s active lapping at the bowl -> 6 mL instead of 45 mL
    expect(estimateDrinkMl(180, null, 24)).toEqual({ ml: 6, estimated: true });
    // Legacy / zero bowl_s falls back to end - start
    expect(estimateDrinkMl(80, null, null)).toEqual({ ml: 20, estimated: true });
    expect(estimateDrinkMl(80, null, 0)).toEqual({ ml: 20, estimated: true });

    const withBowlS: FountainLogEvent = {
      uid: "b1",
      kind: "drink",
      start: TODAY - 600,
      end: TODAY - 420,
      bowl_s: 24,
      cat: "Kitty",
    };
    expect(fountainEventMeta(withBowlS)).toBe("for 24 sec · ~6 mL");

    const summary = summarizeHydrationToday(
      [
        withBowlS,
        { uid: "legacy", kind: "drink", start: TODAY - 1000, end: TODAY - 920, cat: "Kitty" },
      ],
      NOW,
    );
    expect(summary).toEqual([
      { cat: "Kitty", drinks: 2, totalSeconds: 104, estimatedMl: 26, estimated: true },
    ]);

    const mappedWithBowlS = fromKibbleTimelineEvent({
      uid: "ev-bowl",
      kind: "eat",
      start: TODAY - 400,
      end: TODAY - 200,
      bowl_s: 40,
      open: false,
      cat: "Pancake",
      thumb: null,
      scene: null,
    } as never);
    expect(mappedWithBowlS.bowl_s).toBe(40);
    expect(mappedWithBowlS.volumeMl).toBe(10);
  });
});
