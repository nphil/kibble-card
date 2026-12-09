import { describe, expect, test } from "bun:test";
import {
  CLEAN_TANK_LITERS,
  WASTE_TANK_LITERS,
  canTriggerFlush,
  formatTankVolume,
  formatWaterTemp,
  fountainAttention,
  fountainHeadline,
  parseCleanLevel,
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
});
