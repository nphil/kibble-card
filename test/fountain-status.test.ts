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
  ALERT_MESSAGES,
  alertMessages,
  flushStatusLine,
  formatAgo,
  formatClockTime,
  formatOptionalTemp,
  minutesToTimeValue,
  parseAlertCodes,
  parseCleanLevel,
  parseQuietHours,
  parseTimestamp,
  pickNumber,
  quietHoursSummary,
  quietHoursValue,
  refillStatusLine,
  timeFormatFromHass,
  timeValueToMinutes,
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
    expect(parseFlowMode("intermittent")).toBe("intermittent");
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
    expect(formatTankEstimate("clean", 2, 5, false)?.hint).toBe("Rough estimate");
    expect(formatTankEstimate("waste", 0.5, 1.8, false)?.hint).toBe("Rough estimate");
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

describe("automatic care helpers", () => {
  const fmt = { locale: "en-US", timeZone: "UTC" };
  const now = new Date("2026-12-10T20:00:00Z");

  test("alerts: known codes get plain sentences, unknown ones a calm generic line, junk is dropped", () => {
    expect(parseAlertCodes(["refill_timeout", " PUMP_FAULT ", "refill_timeout", 3, ""])).toEqual([
      "refill_timeout",
      "pump_fault",
    ]);
    expect(parseAlertCodes("refill_timeout")).toEqual([]);
    expect(alertMessages(["lift_fault", "mystery"])).toEqual([
      ALERT_MESSAGES.lift_fault,
      "The fountain reported a problem.",
    ]);
  });

  test("clock times are relative to today in the chosen time zone", () => {
    expect(formatClockTime(new Date("2026-12-10T21:30:00Z"), now, fmt)).toBe("9:30 PM");
    expect(formatClockTime(new Date("2026-12-11T07:00:00Z"), now, fmt)).toBe("tomorrow 7:00 AM");
    expect(formatClockTime(new Date("2026-12-09T07:00:00Z"), now, fmt)).toBe("yesterday 7:00 AM");
    expect(formatClockTime(new Date("2026-12-13T07:00:00Z"), now, fmt)).toBe("Sun 7:00 AM");
    expect(formatClockTime(new Date("2026-12-30T07:00:00Z"), now, fmt)).toBe("Dec 30, 7:00 AM");
    // 23:30 UTC is already tomorrow in Tokyo (UTC+9).
    expect(
      formatClockTime(new Date("2026-12-11T23:30:00Z"), now, { locale: "en-US", timeZone: "Asia/Tokyo" }),
    ).toBe("tomorrow 8:30 AM");
    expect(formatClockTime(new Date("2026-12-10T21:30:00Z"), now, { ...fmt, hour12: false })).toBe("21:30");
  });

  test("HA profile -> time format", () => {
    expect(timeFormatFromHass({ language: "en", time_format: "24", time_zone: "server" }, "Europe/London")).toEqual({
      locale: "en",
      timeZone: "Europe/London",
      hour12: false,
    });
    expect(timeFormatFromHass({ language: "en", time_format: "language", time_zone: "local" }, "Europe/London")).toEqual({
      locale: "en",
      timeZone: undefined,
      hour12: undefined,
    });
  });

  test("timestamps: only real times parse", () => {
    expect(parseTimestamp("2026-12-10T21:30:00+00:00")?.toISOString()).toBe("2026-12-10T21:30:00.000Z");
    expect(parseTimestamp(1_780_000_000)).toBeInstanceOf(Date);
    for (const bad of ["unknown", "unavailable", "", "soon", null, undefined, 0, {}]) {
      expect(parseTimestamp(bad)).toBeNull();
    }
  });

  test("ago wording", () => {
    expect(formatAgo(new Date(now.getTime() - 30_000), now)).toBe("just now");
    expect(formatAgo(new Date(now.getTime() - 12 * 60_000), now)).toBe("12 min ago");
    expect(formatAgo(new Date(now.getTime() - 2 * 3600_000), now)).toBe("2 h ago");
    expect(formatAgo(new Date(now.getTime() - 3 * 86_400_000), now)).toBe("3 days ago");
    expect(formatAgo(new Date(now.getTime() + 60_000), now)).toBe("just now");
  });

  test("refill status line", () => {
    const base = { enabled: true, lastRefill: null, waiting: null, pausedUntil: null, now, fmt };
    expect(refillStatusLine({ ...base, enabled: false })).toBeNull();
    expect(refillStatusLine({ ...base, lastRefill: new Date(now.getTime() - 2 * 3600_000) })).toBe("Topped up 2 h ago");
    expect(refillStatusLine({ ...base })).toBe("Tops up when the tray runs low");
    expect(refillStatusLine({ ...base, waiting: "pet_present" })).toBe("Waiting: cat is drinking");
    expect(refillStatusLine({ ...base, waiting: "something_new" })).toBe("Waiting");
    expect(
      refillStatusLine({ ...base, waiting: "paused", pausedUntil: new Date("2026-12-10T21:30:00Z") }),
    ).toBe("Paused until 9:30 PM after a problem");
    expect(refillStatusLine({ ...base, pausedUntil: new Date("2026-12-10T21:30:00Z") })).toBe(
      "Paused until 9:30 PM after a problem",
    );
    // A pause that already ended no longer shows.
    expect(refillStatusLine({ ...base, pausedUntil: new Date("2026-12-10T19:00:00Z") })).toBe(
      "Tops up when the tray runs low",
    );
  });

  test("flush status line", () => {
    const base = { enabled: true, nextFlush: null, waiting: null, now, fmt };
    expect(flushStatusLine({ ...base, enabled: false })).toBeNull();
    expect(flushStatusLine({ ...base, nextFlush: new Date("2026-12-11T07:00:00Z") })).toBe(
      "Next flush around tomorrow 7:00 AM",
    );
    expect(flushStatusLine({ ...base, waiting: "quiet_hours", nextFlush: new Date("2026-12-11T07:00:00Z") })).toBe(
      "Waiting: quiet hours",
    );
    expect(flushStatusLine({ ...base, waiting: "clean_low" })).toBe("Skipped: clean tank is low");
    expect(flushStatusLine({ ...base })).toBe("Next flush time not known yet");
  });

  test("quiet hours conversions", () => {
    expect(minutesToTimeValue(1320)).toBe("22:00");
    expect(minutesToTimeValue(0)).toBe("00:00");
    expect(minutesToTimeValue(1440)).toBeNull();
    expect(minutesToTimeValue(null)).toBeNull();
    expect(timeValueToMinutes("07:05")).toBe(425);
    expect(timeValueToMinutes("24:00")).toBeNull();
    expect(timeValueToMinutes("")).toBeNull();
    expect(quietHoursValue(1320, 420)).toBe("22:00-07:00");
    expect(quietHoursValue(1320, 9999)).toBeNull();
    expect(quietHoursSummary(1320, 420, fmt)).toBe("10:00 PM to 7:00 AM");
    expect(quietHoursSummary(60, 60, fmt)).toBe("All day");
    expect(quietHoursSummary(null, 60, fmt)).toBeNull();
    expect(parseQuietHours("22:00-07:00", undefined)).toEqual({ from: 1320, till: 420 });
    expect(parseQuietHours("unknown", { start_minute: 60, end_minute: 120 })).toEqual({ from: 60, till: 120 });
    expect(parseQuietHours("unknown", undefined)).toBeNull();
    expect(parseQuietHours("25:00-07:00", undefined)).toBeNull();
  });

  test("pickNumber falls through missing, null and NaN, but keeps zero", () => {
    expect(pickNumber(undefined, null, Number.NaN, 0, 5)).toBe(0);
    expect(pickNumber(null, 45.4)).toBe(45.4);
    expect(pickNumber(undefined, null)).toBeNull();
  });

  test("optional temperature row is hidden without a reading and uses the chosen unit", () => {
    expect(formatOptionalTemp(null)).toBeNull();
    expect(formatOptionalTemp(Number.NaN)).toBeNull();
    expect(formatOptionalTemp(45, "C")).toBe(formatWaterTemp(45, "C"));
    expect(formatOptionalTemp(45, "F")).toBe(formatWaterTemp(45, "F"));
  });
});
