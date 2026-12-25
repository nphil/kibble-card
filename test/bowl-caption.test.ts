import { describe, expect, test } from "bun:test";
import { bowlCaption } from "../src/lib/bowl-caption";

describe("bowlCaption", () => {
  test.each([
    [null, "Bowl not seen yet"],
    [0, "Bowl is empty"],
    [0.3, "A few pieces left in the bowl"],
    [0.4, "About \u00bd portion in the bowl"],
    [1.2, "About 1 portion in the bowl"],
    [1.3, "About 1\u00bd portions in the bowl"],
    [2, "About 2 portions in the bowl"],
    [2.5, "About 2\u00bd portions in the bowl"],
    [14, "About 14 portions in the bowl"],
  ])("%p portions", (portions, caption) => {
    expect(bowlCaption(portions)).toBe(caption);
  });
});
