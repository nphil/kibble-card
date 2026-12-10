import { describe, expect, test } from "bun:test";
import {
  CLEAN_TANK_LITERS,
  WASTE_TANK_LITERS,
  CALIBRATION_REFILLS_TARGET,
  canTriggerFlush,
  describeWaterCalibration,
  formatTankEstimate,
  parseWaterCalibration,
  waterCalibrationDetails,
  deepCleanStageLabel,
  formatDeepCleanRemaining,
  formatTankVolume,
  formatWaterTemp,
  fountainAttention,
  fountainHeadline,
  isDeepCleanHot,
  parseCleanLevel,
  parseDeepCleanStage,
  parseFlowMode,
  parseWasteLevel,
  presentCleanTank,
  presentWasteTank,
  type FountainSnapshot,
} from "../src/lib/fountain-status";

function baseSnapshot(overrides: Partial<FountainSnapshot> = {}): FountainSnapshot {
  return {
    online: true,
    cleanLevel: "full",
    cleanPercent: 92,
    wasteLevel: "empty",
    wastePercent: 8,
    trayInstalled: true,
    cleanTankInstalled: true,
    wasteTankInstalled: true,
    flowMode: "smart",
    activity: "idle",
    waterTempC: 21.5,
    heaterInstalled: true,
    heaterEnabled: false,
    heatingNow: false,
    childLock: false,
    cubeDaysLeft: 24,
    drinkingNowCat: null,
    lastDrinkSummary: "Kitty drank 14 min ago",
    ...overrides,
  };
}

describe("fountain status parsers", () => {
  test("parseCleanLevel, parseWasteLevel, and parseFlowMode reject unknown values cleanly", () => {
    expect(parseCleanLevel("full")).toBe("full");
    expect(parseCleanLevel("low")).toBe("low");
    expect(parseCleanLevel("unavailable")).toBe("unknown");
    expect(parseWasteLevel("almost_full")).toBe("high");
    expect(parseWasteLevel("full")).toBe("full");
    expect(parseWasteLevel(undefined)).toBe("unknown");
    expect(parseFlowMode("intermittent")).toBe("smart");
    expect(parseFlowMode("continuous")).toBe("continuous");
    expect(parseFlowMode("off")).toBe("off");
    expect(parseFlowMode("unknown")).toBe("unknown");
  });
});

describe("tank presentations", () => {
  test("removed tanks always surface alert state regardless of stale percentage", () => {
    const clean = presentCleanTank("full", 90, false);
    expect(clean.tone).toBe("alert");
    expect(clean.stateWord).toBe("Removed");
    expect(clean.fillFraction).toBe(0);

    const waste = presentWasteTank("empty", 5, false);
    expect(waste.tone).toBe("alert");
    expect(waste.stateWord).toBe("Removed");
  });

  test("unknown readings stay honest with em-dash and zero fill", () => {
    const clean = presentCleanTank("unknown", null, true);
    expect(clean.tone).toBe("unknown");
    expect(clean.stateWord).toBe("—");
    expect(clean.fillFraction).toBe(0);
  });
});

describe("attention and flush safety interlocks", () => {
  test("healthy fountain has no attention banner and permits flush", () => {
    const snap = baseSnapshot();
    expect(fountainAttention(snap)).toBeNull();
    expect(canTriggerFlush(snap)).toEqual({ allowed: true });
  });

  test("full waste tank, empty clean tank, or lifted tray blocks flush with clear reason", () => {
    expect(canTriggerFlush(baseSnapshot({ wasteLevel: "full" }))).toEqual({
      allowed: false,
      reason: "Empty waste tank first",
    });
    expect(canTriggerFlush(baseSnapshot({ cleanLevel: "empty" }))).toEqual({
      allowed: false,
      reason: "Refill clean tank first",
    });
    expect(canTriggerFlush(baseSnapshot({ trayInstalled: false }))).toEqual({
      allowed: false,
      reason: "Seat the tray first",
    });
    expect(fountainAttention(baseSnapshot({ trayInstalled: false }))?.tone).toBe("alert");
  });

  test("active drink headline overrides idle summary and temperature formats cleanly", () => {
    expect(fountainHeadline(baseSnapshot({ drinkingNowCat: "Pancake" }))).toBe("Pancake is drinking now");
    expect(fountainHeadline(baseSnapshot())).toBe("Kitty drank 14 min ago");
    expect(formatWaterTemp(22.0, "F")).toBe("72 °F");
    expect(formatWaterTemp(22.0, "C")).toBe("22.0 °C");
    expect(formatWaterTemp(null, "F")).toBe("—");
    expect(formatTankVolume(0.88, CLEAN_TANK_LITERS, true, "ok")).toBe("~4.4 / 5.0 L");
    expect(formatTankVolume(0.22, WASTE_TANK_LITERS, true, "ok")).toBe("~0.4 / 1.8 L");
    expect(formatTankVolume(0, CLEAN_TANK_LITERS, false, "alert")).toBe("— / 5.0 L");
  });

  test("deep clean stage parsing, countdown formatting, headline, and hot-water flush lock", () => {
    expect(parseDeepCleanStage("add_water")).toBe("add_water");
    expect(parseDeepCleanStage("CIRCULATING")).toBe("circulating");
    expect(parseDeepCleanStage("cooling")).toBe("cooling");
    expect(parseDeepCleanStage("draining")).toBe("draining");
    expect(parseDeepCleanStage("bogus")).toBe("idle");
    expect(parseDeepCleanStage(undefined)).toBe("idle");

    expect(isDeepCleanHot("circulating")).toBe(true);
    expect(isDeepCleanHot("cooling")).toBe(true);
    expect(isDeepCleanHot("add_water")).toBe(false);
    expect(isDeepCleanHot("idle")).toBe(false);

    expect(deepCleanStageLabel("add_water")).toBe("Ready for boiling water");
    expect(deepCleanStageLabel("circulating")).toBe("Circulating hot water");
    expect(formatDeepCleanRemaining(275)).toBe("4 min 35 sec left");
    expect(formatDeepCleanRemaining(120)).toBe("2 min left");
    expect(formatDeepCleanRemaining(45)).toBe("45 sec left");
    expect(formatDeepCleanRemaining(0)).toBeNull();
    expect(formatDeepCleanRemaining(null)).toBeNull();

    expect(canTriggerFlush(baseSnapshot({ deepCleanStage: "circulating" }))).toEqual({
      allowed: false,
      reason: "Locked while water is hot",
    });
    expect(canTriggerFlush(baseSnapshot({ deepCleanStage: "add_water" }))).toEqual({
      allowed: false,
      reason: "Deep clean in progress",
    });
    expect(fountainHeadline(baseSnapshot({ deepCleanStage: "cooling" }))).toBe("Deep clean: cooling down");
  });
});

describe("learned water ledger", () => {
  test("clean estimate reads as litres left, waste as litres of capacity", () => {
    expect(formatTankEstimate("clean", 3.24, 5, true)).toEqual({ text: "~3.2 L left", hint: null });
    expect(formatTankEstimate("waste", 1.1, 1.8, true)).toEqual({ text: "~1.1 of 1.8 L", hint: null });
  });

  test("an untracked estimate gets a plain-words hint; unknown tracking does not", () => {
    expect(formatTankEstimate("clean", 2, 5, false)?.hint).toBe("Rough estimate until the next refill");
    expect(formatTankEstimate("waste", 0.5, 1.8, false)?.hint).toContain("emptied");
    expect(formatTankEstimate("clean", 2, 5, null)?.hint).toBeNull();
    expect(formatTankEstimate("clean", 2, 5, undefined)?.hint).toBeNull();
  });

  test("estimate is clamped to the tank and missing values give null (caller falls back)", () => {
    expect(formatTankEstimate("clean", 7, 5, true)?.text).toBe("~5.0 L left");
    expect(formatTankEstimate("clean", -1, 5, true)?.text).toBe("~0.0 L left");
    expect(formatTankEstimate("clean", null, 5, true)).toBeNull();
    expect(formatTankEstimate("waste", undefined, 1.8, true)).toBeNull();
    expect(formatTankEstimate("waste", Number.NaN, 1.8, true)).toBeNull();
  });

  test("calibration attributes parse, and are absent on older firmware", () => {
    expect(parseWaterCalibration(undefined)).toBeNull();
    expect(parseWaterCalibration({ percent: 50 })).toBeNull();
    expect(parseWaterCalibration({ calibration_status: "bogus" })).toBeNull();
    expect(
      parseWaterCalibration({
        calibration_status: "Learning",
        clean_cycles: 2,
        waste_cycles: 1,
        tray_refills: 4,
        flow_ml_per_s: 32.5,
      }),
    ).toEqual({ status: "learning", cleanCycles: 2, wasteCycles: 1, trayRefills: 4, flowMlPerS: 32.5 });
    expect(parseWaterCalibration({ calibration_status: "default", clean_cycles: null })?.cleanCycles).toBeNull();
  });

  test("status sentence is plain language for each stage", () => {
    const cal = { cleanCycles: 0, wasteCycles: 0, trayRefills: 0, flowMlPerS: null };
    expect(describeWaterCalibration({ ...cal, status: "default" })).toBe(
      "Using defaults until it has measured a few refills",
    );
    expect(describeWaterCalibration({ ...cal, status: "learning", cleanCycles: 2 })).toBe(
      `Learning, 2 of ${CALIBRATION_REFILLS_TARGET} refills measured`,
    );
    expect(describeWaterCalibration({ ...cal, status: "learning", cleanCycles: 5 })).toBe(
      "Learning, 5 refills measured",
    );
    expect(describeWaterCalibration({ ...cal, status: "calibrated" })).toBe("Calibrated");
  });

  test("detail lines show learned waste size and pump speed only when known", () => {
    const cal = { status: "calibrated" as const, cleanCycles: 3, wasteCycles: 2, trayRefills: 3, flowMlPerS: 32.6 };
    expect(waterCalibrationDetails(cal, 1.72)).toEqual([
      "Waste tank holds about 1.7 L",
      "Refill pump moves about 33 mL a second",
    ]);
    expect(waterCalibrationDetails({ ...cal, flowMlPerS: null }, null)).toEqual([]);
    expect(waterCalibrationDetails({ ...cal, flowMlPerS: 0 }, undefined)).toEqual([]);
  });
});
