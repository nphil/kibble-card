import { describe, expect, test } from "bun:test";
import { feederAlertLines, mealAlertSentence, parseMealAlerts } from "../src/lib/feeder-alerts";
import { alertMessages } from "../src/lib/fountain-status";
import { resolveKibbleEntities } from "../src/lib/resolve-entities";
import type { EntityRegistryEntry } from "../src/types";

const missed = { code: "meal_missed", label: "12:00 AM", amount_l: 2, amount_r: 4, portions: 6, dispensed: null };
const short = { code: "meal_short", label: "6:00 PM", amount_l: 3, amount_r: 3, portions: 6, dispensed: 3 };

describe("feederAlertLines", () => {
  test("says plainly that the feeder is on its backup software", () => {
    expect(feederAlertLines({ alerts: ["fallback_mode"] })).toEqual([
      "The feeder is running its backup software. Scheduled meals may not match your schedule.",
    ]);
  });

  test("names the missed meal and its portions", () => {
    expect(feederAlertLines({ alerts: ["meal_missed"], meals: [missed] })).toEqual([
      "No record that the 12:00 AM meal (2 + 4 portions) was dispensed.",
    ]);
  });

  test("says how much of a short meal came out", () => {
    expect(feederAlertLines({ alerts: ["meal_short"], meals: [short] })).toEqual([
      "The 6:00 PM meal came out short: 3 of 6 portions.",
    ]);
  });

  test("one sentence per alert, each matched to its own meal, in the sensor's order", () => {
    const lines = feederAlertLines({ alerts: ["fallback_mode", "meal_short", "meal_missed"], meals: [missed, short] });
    expect(lines).toHaveLength(3);
    expect(lines[1]).toBe("The 6:00 PM meal came out short: 3 of 6 portions.");
    expect(lines[2]).toBe("No record that the 12:00 AM meal (2 + 4 portions) was dispensed.");
  });

  test("an older sensor with a single `meal` still names it for the first meal alert", () => {
    expect(feederAlertLines({ alerts: ["meal_missed"], meal: { label: "7:00 AM", portions: 1 } })).toEqual([
      "No record that the 7:00 AM meal (1 portion) was dispensed.",
    ]);
  });

  test("a meal alert with no readable meal falls back to a generic sentence, never undefined", () => {
    expect(feederAlertLines({ alerts: ["meal_missed"] })).toEqual(["No record that a scheduled meal was dispensed."]);
    expect(feederAlertLines({ alerts: ["meal_short"], meals: [{ code: "meal_short" }] })).toEqual(["A scheduled meal came out short."]);
  });

  test("an unknown code, or none at all while the sensor is on, still gets a calm sentence", () => {
    expect(feederAlertLines({ alerts: ["something_new"] })).toEqual(["The feeder reported a problem."]);
    expect(feederAlertLines({})).toEqual(["The feeder reported a problem."]);
    expect(feederAlertLines(undefined)).toEqual(["The feeder reported a problem."]);
  });

  test("a short meal without counts still reads naturally", () => {
    expect(mealAlertSentence({ code: "meal_short", label: "6:00 PM", portions: null, dispensed: null, amountL: null, amountR: null })).toBe(
      "The 6:00 PM meal came out short.",
    );
  });
});

describe("parseMealAlerts", () => {
  test("ignores entries without a label", () => {
    expect(parseMealAlerts({ meals: [{ code: "meal_missed" }, missed] }, ["meal_missed"]).map((m) => m.label)).toEqual(["12:00 AM"]);
  });
});

describe("the fountain banner", () => {
  test("knows the backup-software alert", () => {
    expect(alertMessages(["fallback_mode"])).toEqual([
      "The fountain is running its backup software. Its automatic care may not follow your settings.",
    ]);
  });
});

describe("resolving the feeder's Problem sensor and Clear alerts button", () => {
  const entry = (entity_id: string, translation_key: string | null, device_id = "feeder-1"): EntityRegistryEntry => ({
    entity_id,
    translation_key,
    device_id,
    disabled_by: null,
  });

  test("by translation key", () => {
    const registry = Object.fromEntries(
      [
        entry("binary_sensor.cat_feeder_problem", "feeder_problem"),
        entry("button.cat_feeder_clear_alerts", "feeder_clear_alerts"),
        entry("binary_sensor.other_problem", "feeder_problem", "feeder-2"),
      ].map((e) => [e.entity_id, e]),
    );
    const res = resolveKibbleEntities(registry, "feeder-1");
    expect(res.problem).toBe("binary_sensor.cat_feeder_problem");
    expect(res.clearAlertsButton).toBe("button.cat_feeder_clear_alerts");
  });

  test("by entity id when the registry carries no translation key", () => {
    const registry = Object.fromEntries(
      [entry("binary_sensor.cat_feeder_problem", null), entry("button.cat_feeder_clear_alerts", null)].map((e) => [e.entity_id, e]),
    );
    const res = resolveKibbleEntities(registry, "feeder-1");
    expect(res.problem).toBe("binary_sensor.cat_feeder_problem");
    expect(res.clearAlertsButton).toBe("button.cat_feeder_clear_alerts");
  });
});
