import { describe, expect, test } from "bun:test";
import {
  DEEP_CLEAN_CIRCULATE_TOTAL_S,
  DEEP_CLEAN_COOLING_TOTAL_S,
  DEEP_CLEAN_STEPS,
  canStartDeepClean,
  deepCleanProgressRing,
  deepCleanStepIndex,
  findFountainDeviceId,
  formatTempFOrC,
  type DeepCleanStartSnapshot,
} from "../src/lib/deep-clean-wizard";
import type { EntityRegistryEntry } from "../src/types";

function readySnapshot(overrides: Partial<DeepCleanStartSnapshot> = {}): DeepCleanStartSnapshot {
  return {
    online: true,
    trayInstalled: true,
    wasteTankInstalled: true,
    wasteLevel: "empty",
    waterTempC: 22.0,
    ...overrides,
  };
}

describe("DEEP_CLEAN_STEPS and deepCleanStepIndex", () => {
  test("defines the 5 official deep-clean wizard steps in order", () => {
    expect(DEEP_CLEAN_STEPS.map((s) => s.id)).toEqual([
      "prep",
      "draining",
      "add_water",
      "circulating",
      "cooling",
    ]);
    expect(DEEP_CLEAN_STEPS.map((s) => s.title)).toEqual([
      "Prepare",
      "Drain",
      "Pour",
      "Sanitize",
      "Cool & rinse",
    ]);
    expect(DEEP_CLEAN_STEPS.map((s) => s.shortLabel)).toEqual([
      "Prep",
      "Drain",
      "Pour",
      "Sanitize",
      "Rinse",
    ]);
  });

  test("maps every stage and post-cooling finishReady state to 0..4", () => {
    expect(deepCleanStepIndex("idle", false)).toBe(0);
    expect(deepCleanStepIndex(undefined, false)).toBe(0);
    expect(deepCleanStepIndex("draining", false)).toBe(1);
    expect(deepCleanStepIndex("add_water", false)).toBe(2);
    expect(deepCleanStepIndex("circulating", false)).toBe(3);
    expect(deepCleanStepIndex("cooling", false)).toBe(4);
    expect(deepCleanStepIndex("idle", true)).toBe(4);
    expect(deepCleanStepIndex(undefined, true)).toBe(4);
    // Active stage takes precedence even if finishReady was still true
    expect(deepCleanStepIndex("draining", true)).toBe(1);
  });
});

describe("deepCleanProgressRing", () => {
  test("computes circumference, dashOffset, pct, and MM:SS clock text across countdown", () => {
    const r = 64;
    const c = 2 * Math.PI * r;

    const start = deepCleanProgressRing(DEEP_CLEAN_CIRCULATE_TOTAL_S, DEEP_CLEAN_CIRCULATE_TOTAL_S, r);
    expect(start.circumference).toBeCloseTo(c, 5);
    expect(start.pct).toBe(0);
    expect(start.dashOffset).toBeCloseTo(c, 5);
    expect(start.clockText).toBe("05:00");

    const mid = deepCleanProgressRing(150, DEEP_CLEAN_CIRCULATE_TOTAL_S, r);
    expect(mid.pct).toBe(50);
    expect(mid.dashOffset).toBeCloseTo(c * 0.5, 5);
    expect(mid.clockText).toBe("02:30");

    const sample = deepCleanProgressRing(282, DEEP_CLEAN_CIRCULATE_TOTAL_S, r);
    expect(sample.clockText).toBe("04:42");
    expect(sample.pct).toBe(6);

    const coolingStart = deepCleanProgressRing(DEEP_CLEAN_COOLING_TOTAL_S, DEEP_CLEAN_COOLING_TOTAL_S, r);
    expect(coolingStart.clockText).toBe("10:00");
    expect(coolingStart.pct).toBe(0);

    const done = deepCleanProgressRing(0, DEEP_CLEAN_CIRCULATE_TOTAL_S, r);
    expect(done.pct).toBe(100);
    expect(done.dashOffset).toBeCloseTo(0, 5);
    expect(done.clockText).toBe("00:00");
  });

  test("handles null, negative, and out-of-range inputs safely", () => {
    const missing = deepCleanProgressRing(null, 300, 50);
    expect(missing.pct).toBe(0);
    expect(missing.dashOffset).toBeCloseTo(missing.circumference, 5);
    expect(missing.clockText).toBe("--:--");

    const negative = deepCleanProgressRing(-12, 300, 50);
    expect(negative.pct).toBe(100);
    expect(negative.dashOffset).toBeCloseTo(0, 5);
    expect(negative.clockText).toBe("00:00");

    const overTotal = deepCleanProgressRing(350, 300, 50);
    expect(overTotal.pct).toBe(0);
    expect(overTotal.clockText).toBe("05:50");

    const badTotal = deepCleanProgressRing(120, 0, 50);
    expect(badTotal.pct).toBe(0);
    expect(badTotal.clockText).toBe("02:00");
  });
});

describe("canStartDeepClean", () => {
  test("allows start when fountain is online, hardware is seated, waste has room, and water is cool", () => {
    expect(canStartDeepClean(readySnapshot())).toEqual({ allowed: true, reason: null });
    expect(canStartDeepClean(readySnapshot({ waterTempC: 47.9 }))).toEqual({ allowed: true, reason: null });
    // Unknown sensor readings (null) do not block start
    expect(
      canStartDeepClean(
        readySnapshot({
          trayInstalled: null,
          wasteTankInstalled: null,
          wasteLevel: "unknown",
          waterTempC: null,
        }),
      ),
    ).toEqual({ allowed: true, reason: null });
  });

  test("blocks start on offline, missing tray, missing/full waste tank, or hot water (>= 48 C)", () => {
    expect(canStartDeepClean(readySnapshot({ online: false })).allowed).toBe(false);
    expect(canStartDeepClean(readySnapshot({ online: false })).reason).toContain("offline");

    expect(canStartDeepClean(readySnapshot({ trayInstalled: false })).allowed).toBe(false);
    expect(canStartDeepClean(readySnapshot({ trayInstalled: false })).reason).toContain("tray");

    expect(canStartDeepClean(readySnapshot({ wasteTankInstalled: false })).allowed).toBe(false);
    expect(canStartDeepClean(readySnapshot({ wasteTankInstalled: false })).reason).toContain("waste tank");

    expect(canStartDeepClean(readySnapshot({ wasteLevel: "full" })).allowed).toBe(false);
    expect(canStartDeepClean(readySnapshot({ wasteLevel: "full" })).reason).toContain("Empty");

    expect(canStartDeepClean(readySnapshot({ waterTempC: 48 })).allowed).toBe(false);
    expect(canStartDeepClean(readySnapshot({ waterTempC: 62 })).allowed).toBe(false);
    expect(canStartDeepClean(readySnapshot({ waterTempC: 62 })).reason).toContain("hot");
  });
});

describe("formatTempFOrC", () => {
  test("formats Celsius and Fahrenheit cleanly and marks >= 45 C as hot", () => {
    expect(formatTempFOrC(22.0, "F")).toEqual({ text: "72 °F", isHot: false });
    expect(formatTempFOrC(22.0, "C")).toEqual({ text: "22.0 °C", isHot: false });
    expect(formatTempFOrC(44.9, "F")).toEqual({ text: "113 °F", isHot: false });
    expect(formatTempFOrC(45.0, "F")).toEqual({ text: "113 °F", isHot: true });
    expect(formatTempFOrC(45.0, "C")).toEqual({ text: "45.0 °C", isHot: true });
    expect(formatTempFOrC(82.5, "F")).toEqual({ text: "181 °F", isHot: true });
    expect(formatTempFOrC(null, "F")).toEqual({ text: "—", isHot: false });
    expect(formatTempFOrC(undefined, "C")).toEqual({ text: "—", isHot: false });
  });
});

describe("findFountainDeviceId", () => {
  test("auto-discovers the fountain device while ignoring feeder entities and disabled entries", () => {
    const entities: Record<string, EntityRegistryEntry> = {
      "sensor.feeder_food_in_bowl": {
        entity_id: "sensor.feeder_food_in_bowl",
        device_id: "dev_feeder",
        platform: "kibble",
        translation_key: "bowl_portions",
      },
      "sensor.old_fountain_activity": {
        entity_id: "sensor.old_fountain_activity",
        device_id: "dev_disabled",
        platform: "kibble",
        translation_key: "fountain_activity",
        disabled_by: "user",
      },
      "sensor.founty_activity": {
        entity_id: "sensor.founty_activity",
        device_id: "dev_founty",
        platform: "kibble",
        translation_key: "fountain_activity",
      },
    };
    expect(findFountainDeviceId(entities)).toBe("dev_founty");
    expect(findFountainDeviceId({ "sensor.feeder_food_in_bowl": entities["sensor.feeder_food_in_bowl"]! })).toBeNull();
    expect(findFountainDeviceId(undefined)).toBeNull();
  });
});
