import { describe, expect, it } from "bun:test";
import {
  DEFAULT_DAILY_WATER_GOAL_ML,
  buildHouseholdStatsMessage,
  catPortraitKind,
  catStatusBadge,
  formatEatingDuration,
  formatHydrationGoal,
  formatHydrationSubtitle,
  formatNutritionSummary,
  hydrationRingMetrics,
  kibbleHealthWatchKey,
  safeCatColor,
} from "../src/lib/cat-health";
import type { EntityRegistryEntry, HassEntityState } from "../src/types";

const NOW = new Date("2026-12-09T20:00:00-05:00");
const NOW_SEC = Math.floor(NOW.getTime() / 1000);

describe("catPortraitKind", () => {
  it("matches Kitty and Pancake case-insensitively and falls back to generic for other names", () => {
    expect(catPortraitKind("Kitty")).toBe("kitty");
    expect(catPortraitKind("  kitty  ")).toBe("kitty");
    expect(catPortraitKind("PANCAKE")).toBe("pancake");
    expect(catPortraitKind("Milo")).toBe("generic");
    expect(catPortraitKind("")).toBe("generic");
  });
});

describe("safeCatColor", () => {
  it("keeps valid CSS colors, maps numeric palette indices, and falls back cleanly", () => {
    expect(safeCatColor("#3FA7A0", 0)).toBe("#3FA7A0");
    expect(safeCatColor("rgb(10, 20, 30)", 1)).toBe("rgb(10, 20, 30)");
    expect(safeCatColor("javascript:alert(1)", 0)).toBe("#3FA7A0");
    expect(safeCatColor(null, 1)).toBe("#9A5B9E");
    expect(safeCatColor(1, 0)).toBe("#9A5B9E");
    expect(safeCatColor(0, 1)).toBe("#3FA7A0");
  });
});

describe("catStatusBadge", () => {
  it("prioritizes drinking > eating > present > last_seen > idle", () => {
    expect(
      catStatusBadge(
        { drinking_now: true, eating_now: true, present: true, last_seen: NOW_SEC - 60 },
        NOW,
      ),
    ).toEqual({ label: "Drinking now", tone: "drinking", live: true });

    expect(
      catStatusBadge(
        { drinking_now: false, eating_now: true, present: true, last_seen: NOW_SEC - 60 },
        NOW,
      ),
    ).toEqual({ label: "Eating now", tone: "eating", live: true });

    expect(
      catStatusBadge(
        { drinking_now: false, eating_now: false, present: true, last_seen: NOW_SEC - 60 },
        NOW,
      ),
    ).toEqual({ label: "Here now", tone: "present", live: true });

    expect(
      catStatusBadge(
        { drinking_now: false, eating_now: false, present: false, last_seen: NOW_SEC - 12 * 60 },
        NOW,
      ),
    ).toEqual({ label: "Seen 12m ago", tone: "idle", live: false });

    expect(
      catStatusBadge(
        { drinking_now: false, eating_now: false, present: false, last_seen: null },
        NOW,
      ),
    ).toEqual({ label: "Not seen yet", tone: "idle", live: false });
  });
});

describe("hydration helpers", () => {
  it("computes circular SVG ring metrics cleanly and clamps visual arc to 0..100", () => {
    const half = hydrationRingMetrics(50, 25);
    expect(half.displayPct).toBe(50);
    expect(half.fillPct).toBe(50);
    expect(half.dashOffset).toBeCloseTo(half.circumference / 2, 5);

    const over = hydrationRingMetrics(135.4, 25);
    expect(over.displayPct).toBe(135);
    expect(over.fillPct).toBe(100);
    expect(over.dashOffset).toBeCloseTo(0, 5);

    const empty = hydrationRingMetrics(-10, 25);
    expect(empty.displayPct).toBe(0);
    expect(empty.dashOffset).toBeCloseTo(empty.circumference, 5);
  });

  it("formats intake, default goal, and drink subtitles", () => {
    expect(formatHydrationGoal(84.4, 200)).toEqual({ amountText: "~84 mL", goalText: "/ 200 mL" });
    expect(formatHydrationGoal(0, 0)).toEqual({
      amountText: "0 mL",
      goalText: `/ ${DEFAULT_DAILY_WATER_GOAL_ML} mL`,
    });

    expect(formatHydrationSubtitle({ drinks_today: 0, last_drink: null }, "en-US")).toBe(
      "No drinks yet today",
    );
    expect(formatHydrationSubtitle({ drinks_today: 1, last_drink: null }, "en-US")).toBe(
      "1 drink today",
    );
    const sub = formatHydrationSubtitle({ drinks_today: 3, last_drink: NOW_SEC - 300 }, "en-US");
    expect(sub.startsWith("3 drinks · last at ")).toBe(true);
  });
});

describe("nutrition helpers", () => {
  it("formats eating duration and daily meal copy", () => {
    expect(formatEatingDuration(0)).toBeNull();
    expect(formatEatingDuration(45)).toBe("45 sec eating");
    expect(formatEatingDuration(180)).toBe("3 min eating");

    expect(
      formatNutritionSummary({ meals_today: 0, eat_s_today: 0, last_meal: null }, NOW),
    ).toEqual({
      headline: "No meals yet today",
      detail: null,
    });

    expect(
      formatNutritionSummary(
        { meals_today: 1, eat_s_today: 240, last_meal: NOW_SEC - 45 * 60 },
        NOW,
      ),
    ).toEqual({
      headline: "1 meal today · 4 min eating",
      detail: "Last meal 45m ago",
    });

    expect(
      formatNutritionSummary(
        { meals_today: 3, eat_s_today: 0, last_meal: NOW_SEC - 10 },
        NOW,
      ),
    ).toEqual({
      headline: "3 meals today",
      detail: "Last meal just now",
    });
  });
});

describe("buildHouseholdStatsMessage & kibbleHealthWatchKey", () => {
  it("includes daily_water_goal_ml only when a positive number is configured", () => {
    expect(buildHouseholdStatsMessage()).toEqual({ type: "kibble/household/stats" });
    expect(buildHouseholdStatsMessage({ daily_water_goal_ml: 250 })).toEqual({
      type: "kibble/household/stats",
      daily_water_goal_ml: 250,
    });
    expect(buildHouseholdStatsMessage({ daily_water_goal_ml: 0 })).toEqual({
      type: "kibble/household/stats",
    });
  });

  it("changes watch key only when a Kibble presence/drinking/eating/meals entity updates", () => {
    const entities: Record<string, EntityRegistryEntry> = {
      "binary_sensor.founty_drinking": {
        entity_id: "binary_sensor.founty_drinking",
        device_id: "f1",
        platform: "kibble",
        translation_key: "fountain_drinking",
        disabled_by: null,
      },
      "binary_sensor.feeder_kitty_present": {
        entity_id: "binary_sensor.feeder_kitty_present",
        device_id: "d1",
        platform: "kibble",
        translation_key: "kitty_present",
        disabled_by: null,
      },
      "sensor.living_room_temp": {
        entity_id: "sensor.living_room_temp",
        device_id: "other",
        platform: "mqtt",
        translation_key: null,
        disabled_by: null,
      },
    };
    const mkState = (entity_id: string, state: string, last_updated: string): HassEntityState => ({
      entity_id,
      state,
      attributes: {},
      last_changed: last_updated,
      last_updated,
    });

    const states1 = {
      "binary_sensor.founty_drinking": mkState("binary_sensor.founty_drinking", "off", "t1"),
      "binary_sensor.feeder_kitty_present": mkState("binary_sensor.feeder_kitty_present", "off", "t1"),
      "sensor.living_room_temp": mkState("sensor.living_room_temp", "70", "t1"),
    };
    const states2 = {
      ...states1,
      "sensor.living_room_temp": mkState("sensor.living_room_temp", "72", "t2"),
    };
    const states3 = {
      ...states2,
      "binary_sensor.founty_drinking": mkState("binary_sensor.founty_drinking", "on", "t3"),
    };

    const k1 = kibbleHealthWatchKey({ entities, states: states1 });
    const k2 = kibbleHealthWatchKey({ entities, states: states2 });
    const k3 = kibbleHealthWatchKey({ entities, states: states3 });
    expect(k1).toBe(k2);
    expect(k3).not.toBe(k2);
  });
});
