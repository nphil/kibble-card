import { describe, expect, test } from "bun:test";
import {
  CLEAN_TANK_LITERS,
  WASTE_TANK_LITERS,
  canTriggerFlush,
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
