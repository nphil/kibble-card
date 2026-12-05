/** The words and counts of the double-check screen, which is the review queue showing photos a
 * person already answered and Kibble doubts. Pure, so the wording is tested once. */

import type { PhotoQueueItem } from "../types";
import { formatCount } from "./format-count";

/** A saved answer as it reads in a sentence: a cat's name, or "not a cat". */
function named(answer: string): string {
  return answer === "not_a_cat" ? "not a cat" : answer;
}

/** "You said Pancake, Kibble thinks Kitty". `null` for an item without a doubt. */
export function doubtSentence(item: Pick<PhotoQueueItem, "doubt">): string | null {
  const { doubt } = item;
  return doubt ? `You said ${named(doubt.label)}, Kibble thinks ${named(doubt.model_says)}` : null;
}

/** Whether an answer sent for the photo leaves the earlier answer as it was. */
export function isKept(item: Pick<PhotoQueueItem, "doubt">, label: string): boolean {
  return item.doubt?.label === label;
}

export interface DoubtTally {
  kept: number;
  changed: number;
}

/** How a sitting went: the answers (photo uid to label) that kept the earlier answer, and the
 * ones that changed it. */
export function tallyDoubts(items: readonly PhotoQueueItem[], answers: ReadonlyMap<string, string>): DoubtTally {
  const tally: DoubtTally = { kept: 0, changed: 0 };
  for (const item of items) {
    const label = answers.get(item.sample.uid);
    if (label === undefined) continue;
    if (isKept(item, label)) tally.kept++;
    else tally.changed++;
  }
  return tally;
}

/** "3 changed, 5 kept"; "All 8 kept" and "All 2 changed" when it was one or the other, "1 kept"
 * for a single photo. Empty when nothing was answered. */
export function doubtSummaryLine({ kept, changed }: DoubtTally, locale?: string): string {
  const total = kept + changed;
  if (total === 0) return "";
  const all = total > 1 ? `All ${formatCount(total, locale)}` : "1";
  if (changed === 0) return `${all} kept`;
  if (kept === 0) return `${all} changed`;
  return `${formatCount(changed, locale)} changed, ${formatCount(kept, locale)} kept`;
}

/** The entry's label: "52 to double-check". */
export function doubtCountLabel(count: number, locale?: string): string {
  return `${formatCount(count, locale)} to double-check`;
}
