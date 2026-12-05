import { describe, expect, test } from "bun:test";
import { doubtCountLabel, doubtSentence, doubtSummaryLine, isKept, tallyDoubts } from "../src/lib/double-check";
import type { PhotoQueueItem } from "../src/types";

function item(uid: string, label: string, says: string): PhotoQueueItem {
  return {
    sample: { uid } as PhotoQueueItem["sample"],
    visit: { uid: "v", start: 0, kind: "eat", scene: null, in_scene: false },
    doubt: { label, model_says: says, model_probability: 0.9 },
  };
}

describe("double-check wording", () => {
  test("says what the person said and what Kibble thinks, in the card's own words", () => {
    expect(doubtSentence(item("a", "Pancake", "Kitty"))).toBe("You said Pancake, Kibble thinks Kitty");
    expect(doubtSentence(item("a", "not_a_cat", "Kitty"))).toBe("You said not a cat, Kibble thinks Kitty");
    expect(doubtSentence(item("a", "Kitty", "not_a_cat"))).toBe("You said Kitty, Kibble thinks not a cat");
    expect(doubtSentence({})).toBeNull();
  });

  test("the entry reads as a count to double-check", () => {
    expect(doubtCountLabel(52)).toBe("52 to double-check");
    expect(doubtCountLabel(1200, "en-US")).toBe("1,200 to double-check");
  });
});

describe("double-check outcome", () => {
  const items = [item("a", "Pancake", "Kitty"), item("b", "Pancake", "Kitty"), item("c", "Kitty", "Pancake"), item("d", "Kitty", "Pancake")];

  test("an answer that repeats the earlier one is kept, any other is a change (including 'Don't use')", () => {
    expect(isKept(items[0]!, "Pancake")).toBe(true);
    expect(isKept(items[0]!, "Kitty")).toBe(false);
    expect(isKept(items[0]!, "skip")).toBe(false);
  });

  test("a sitting counts kept and changed over answered photos only", () => {
    const answers = new Map([["a", "Pancake"], ["b", "Kitty"], ["c", "skip"]]);
    expect(tallyDoubts(items, answers)).toEqual({ kept: 1, changed: 2 });
  });

  test("the summary line names both counts, or says all", () => {
    expect(doubtSummaryLine({ kept: 5, changed: 3 })).toBe("3 changed, 5 kept");
    expect(doubtSummaryLine({ kept: 8, changed: 0 })).toBe("All 8 kept");
    expect(doubtSummaryLine({ kept: 0, changed: 2 })).toBe("All 2 changed");
    expect(doubtSummaryLine({ kept: 1, changed: 0 })).toBe("1 kept");
    expect(doubtSummaryLine({ kept: 0, changed: 0 })).toBe("");
  });
});
