import { describe, expect, test } from "bun:test";
import { foodForHopper, hopperAriaLabel, hopperDisplayName, hopperFoodName, hopperView, hopperViews, parseHopperLevel, parseHopperRemaining, type HopperRemaining } from "../src/lib/hopper-status";

const NOW = new Date("2026-12-25T05:22:00Z");
const TWO_DAYS_AGO = "2026-12-23T05:22:00+00:00";

/** Filled to 55 % two days ago out of PETKIT's 125 portions, 3 gone since. */
function remaining(partial: Partial<HopperRemaining> = {}): HopperRemaining {
  return { portions: 66, filledAt: TWO_DAYS_AGO, filledPercent: 55, portionsSince: 3, capacity: 125, capacityLearned: false, ...partial };
}

/** What the sensor reads before anyone has said how full the hopper is. */
const UNREPORTED: HopperRemaining = { portions: null, filledAt: null, filledPercent: null, portionsSince: null, capacity: null, capacityLearned: false };

function sensor(state: string, attributes: Record<string, unknown>) {
  return { entity_id: "sensor.x", state, last_changed: "", last_updated: "", attributes };
}

describe("parseHopperLevel", () => {
  test("only the three real states parse", () => {
    expect(parseHopperLevel("empty")).toBe("empty");
    expect(parseHopperLevel("low")).toBe("low");
    expect(parseHopperLevel("ok")).toBe("ok");
  });

  test("rejects unavailable/unknown/undefined -- never guesses", () => {
    expect(parseHopperLevel("unavailable")).toBeNull();
    expect(parseHopperLevel("unknown")).toBeNull();
    expect(parseHopperLevel(undefined)).toBeNull();
  });
});

describe("parseHopperRemaining", () => {
  test("reads the count and what it is counted from", () => {
    const attributes = { filled_at: TWO_DAYS_AGO, filled_percent: 55, portions_since: 3, capacity: 125, capacity_learned: false };
    expect(parseHopperRemaining(sensor("66", attributes))).toEqual(remaining());
    expect(parseHopperRemaining(sensor("66", { ...attributes, capacity_learned: true }))?.capacityLearned).toBe(true);
  });

  test("a hopper nobody has reported on has nothing, and a missing sensor is null", () => {
    expect(parseHopperRemaining(sensor("unknown", {}))).toEqual(UNREPORTED);
    expect(parseHopperRemaining(undefined)).toBeNull();
  });
});

describe("hopperView", () => {
  test("an unknown level is a neutral dash, never a guessed state", () => {
    expect(hopperView(1, null, UNREPORTED, NOW)).toEqual({ index: 1, level: null, tone: "unknown", headline: "Unknown", fillFraction: null, detail: null });
  });

  test("a counted hopper shows how full it is, drawn to scale, and the portions behind it", () => {
    const view = hopperView(2, "ok", remaining(), NOW);
    expect(view.tone).toBe("ok");
    expect(view.headline).toBe("53%");
    expect(view.fillFraction).toBeCloseTo(66 / 125);
    expect(view.detail).toBe("About 66 portions left. Filled to 55% 2 days ago, 3 portions since");
  });

  test("a full one fills the tank and is just 'Filled'", () => {
    const view = hopperView(1, "ok", remaining({ portions: 125, filledPercent: 100, portionsSince: 0, filledAt: "2026-12-25T05:02:00Z" }), NOW);
    expect(view.fillFraction).toBe(1);
    expect(view.headline).toBe("100%");
    expect(view.detail).toBe("About 125 portions left. Filled 20 minutes ago");
  });

  test("a single portion is not '1 portions'", () => {
    expect(hopperView(1, "low", remaining({ portions: 1, portionsSince: 1 }), NOW).detail).toBe("About 1 portion left. Filled to 55% 2 days ago, 1 portion since");
  });

  test("low still says about how much is left", () => {
    const view = hopperView(1, "low", remaining({ portions: 8, portionsSince: 61 }), NOW);
    expect(view.tone).toBe("low");
    expect(view.headline).toBe("Low");
    expect(view.detail).toBe("About 8 portions left. Filled to 55% 2 days ago, 61 portions since");
  });

  test("a low hopper counted down to nothing never draws as empty: only a person says empty", () => {
    expect(hopperView(1, "low", remaining({ portions: 0 }), NOW).fillFraction).toBeGreaterThan(0);
    const empty = hopperView(1, "empty", remaining({ portions: 0, filledPercent: 0, portionsSince: 0 }), NOW);
    expect(empty.headline).toBe("Empty");
    expect(empty.fillFraction).toBe(0);
    expect(empty.detail).toBe("Marked empty 2 days ago");
  });

  test("portions still going out of a hopper marked empty are not worth a word", () => {
    expect(hopperView(1, "empty", remaining({ portions: 0, filledPercent: 0, portionsSince: 4 }), NOW).detail).toBe("Marked empty 2 days ago");
  });

  test("a feeder that only reports a level (the stock Petkit stack) claims no amount", () => {
    expect(hopperView(1, "ok", null, NOW)).toMatchObject({ headline: "Stocked", detail: null });
    expect(hopperView(1, "low", null, NOW)).toMatchObject({ headline: "Low", detail: null });
    expect(hopperView(1, "ok", null, NOW).fillFraction).toBeLessThan(1);
  });
});

describe("hopperViews", () => {
  test("two compartments are two views", () => {
    expect(hopperViews(false, "ok", "low", null, null, NOW).map((v) => [v.index, v.tone])).toEqual([
      [1, "ok"],
      [2, "low"],
    ]);
  });

  test("the undivided bin is hopper 1's count alone, whatever hopper 2 last read", () => {
    const views = hopperViews(true, "ok", "empty", remaining({ portions: 150, capacity: 210 }), remaining({ portions: 0, filledPercent: 0 }), NOW);
    expect(views).toHaveLength(1);
    expect(views[0]).toMatchObject({ index: null, tone: "ok", headline: "71%" });
  });
});

describe("hopperAriaLabel", () => {
  test("unknown", () => {
    expect(hopperAriaLabel(hopperView(1, null, null, NOW))).toBe("Hopper 1: level unknown");
  });

  test("plain state with no detail", () => {
    expect(hopperAriaLabel(hopperView(2, "ok", null, NOW))).toBe("Hopper 2: Stocked");
  });

  test("appends the detail sentence when present", () => {
    expect(hopperAriaLabel(hopperView(2, "ok", remaining(), NOW))).toBe("Hopper 2: 53%. About 66 portions left. Filled to 55% 2 days ago, 3 portions since");
  });
});

describe("hopperFoodName", () => {
  test("unavailable, unknown, and blank all mean unnamed", () => {
    expect(hopperFoodName(undefined)).toBeNull();
    expect(hopperFoodName({ entity_id: "text.f", state: "unavailable", attributes: {}, last_changed: "", last_updated: "" })).toBeNull();
    expect(hopperFoodName({ entity_id: "text.f", state: "unknown", attributes: {}, last_changed: "", last_updated: "" })).toBeNull();
    expect(hopperFoodName({ entity_id: "text.f", state: "  ", attributes: {}, last_changed: "", last_updated: "" })).toBeNull();
  });

  test("trims a real name", () => {
    expect(hopperFoodName({ entity_id: "text.f", state: " Kibble ", attributes: {}, last_changed: "", last_updated: "" })).toBe("Kibble");
  });
});

describe("hopperDisplayName / foodForHopper", () => {
  test("the single combined tank is never named, even when a food string is passed in", () => {
    const view = hopperView(null, "ok", null, NOW);
    expect(hopperDisplayName(view, "Kibble")).toBe("Hopper");
  });

  test("dual mode uses the food name once set", () => {
    const view = hopperView(1, "ok", null, NOW);
    expect(hopperDisplayName(view, "Kibble")).toBe("Kibble");
  });

  test("dual mode falls back to 'Hopper N' when unnamed", () => {
    const view = hopperView(2, "ok", null, NOW);
    expect(hopperDisplayName(view, null)).toBe("Hopper 2");
  });

  test("foodForHopper picks the matching side and null for the combined tank", () => {
    expect(foodForHopper(1, "Kibble", "Freeze-dried")).toBe("Kibble");
    expect(foodForHopper(2, "Kibble", "Freeze-dried")).toBe("Freeze-dried");
    expect(foodForHopper(null, "Kibble", "Freeze-dried")).toBeNull();
  });
});

describe("hopperAriaLabel with food", () => {
  test("the accessible name follows the food name, matching the visible label", () => {
    const label = hopperAriaLabel(hopperView(1, "ok", null, NOW), "Kibble");
    expect(label).toBe("Kibble: Stocked");
  });

  test("defaults to the plain 'Hopper N' name when no food is passed", () => {
    expect(hopperAriaLabel(hopperView(2, "ok", null, NOW))).toBe("Hopper 2: Stocked");
  });
});
