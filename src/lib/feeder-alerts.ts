/** The feeder's alert banner: one plain sentence per alert the integration's Problem sensor
 * reports (`binary_sensor.<feeder>_problem`, attribute `alerts`). Pure text rules, no hass.
 *
 * The integration also sends its own sentences (`message`); the card words them itself so a
 * sentence can be as short as this card's width needs and stay in step with the fountain card. */

import { parseAlertCodes } from "./fountain-status";

/** One open meal alert as the Problem sensor's `meals` attribute lists it. */
export interface FeederMealAlert {
  code: string;
  label: string;
  portions: number | null;
  dispensed: number | null;
  amountL: number | null;
  amountR: number | null;
}

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

function mealFrom(raw: unknown, code: string): FeederMealAlert | null {
  if (!raw || typeof raw !== "object") return null;
  const m = raw as Record<string, unknown>;
  const label = typeof m.label === "string" && m.label.trim() ? m.label.trim() : null;
  if (!label) return null;
  return {
    code: typeof m.code === "string" ? m.code : code,
    label,
    portions: num(m.portions),
    dispensed: num(m.dispensed),
    amountL: num(m.amount_l),
    amountR: num(m.amount_r),
  };
}

/** The meal alerts out of the sensor's attributes: the `meals` list, or the older single `meal`
 * attached to the first meal code. Anything unreadable is dropped (the sentence goes generic). */
export function parseMealAlerts(attributes: Record<string, unknown> | undefined, codes: readonly string[]): FeederMealAlert[] {
  const out: FeederMealAlert[] = [];
  const list = attributes?.meals;
  if (Array.isArray(list)) {
    for (const item of list) {
      const meal = mealFrom(item, "");
      if (meal && meal.code) out.push(meal);
    }
    return out;
  }
  const firstMealCode = codes.find((c) => c === "meal_missed" || c === "meal_short");
  const single = firstMealCode ? mealFrom(attributes?.meal, firstMealCode) : null;
  return single ? [single] : out;
}

function portionsText(meal: FeederMealAlert): string | null {
  if (meal.amountL !== null && meal.amountR !== null && meal.amountL > 0 && meal.amountR > 0) {
    return `${meal.amountL} + ${meal.amountR} portions`;
  }
  const total = meal.portions ?? (meal.amountL ?? 0) + (meal.amountR ?? 0);
  return total > 0 ? `${total} portion${total === 1 ? "" : "s"}` : null;
}

/** The sentence for one meal alert. */
export function mealAlertSentence(meal: FeederMealAlert): string {
  if (meal.code === "meal_short") {
    const total = meal.portions;
    if (total !== null && meal.dispensed !== null) {
      return `The ${meal.label} meal came out short: ${meal.dispensed} of ${total} portions.`;
    }
    return `The ${meal.label} meal came out short.`;
  }
  const portions = portionsText(meal);
  return portions ? `No record that the ${meal.label} meal (${portions}) was dispensed.` : `No record that the ${meal.label} meal was dispensed.`;
}

/** Plain sentences for the feeder's open alerts, in the order the sensor lists them. */
export function feederAlertLines(attributes: Record<string, unknown> | undefined): string[] {
  const codes = parseAlertCodes(attributes?.alerts);
  const meals = parseMealAlerts(attributes, codes);
  const lines: string[] = [];
  const usedMeals = new Set<FeederMealAlert>();
  for (const code of codes.length ? codes : ["unknown"]) {
    if (code === "fallback_mode") {
      lines.push("The feeder is running its backup software. Scheduled meals may not match your schedule.");
    } else if (code === "meal_missed" || code === "meal_short") {
      const meal = meals.find((m) => m.code === code && !usedMeals.has(m));
      if (meal) usedMeals.add(meal);
      lines.push(
        meal
          ? mealAlertSentence(meal)
          : code === "meal_short"
            ? "A scheduled meal came out short."
            : "No record that a scheduled meal was dispensed.",
      );
    } else {
      lines.push("The feeder reported a problem.");
    }
  }
  return lines;
}
