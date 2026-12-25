/** The one line under the bowl drawing (also its title and aria-label): what is lying in the
 * bowl, in words, so nobody has to judge the picture. `null` means the feeder has not had a
 * clear look yet. Amounts are portions, rounded to the nearest half. */
export function bowlCaption(portions: number | null): string {
  if (portions == null) return "Bowl not seen yet";
  if (portions <= 0) return "Bowl is empty";
  if (portions < 0.4) return "A few pieces left in the bowl";
  const halves = Math.round(portions * 2);
  const amount = `${Math.floor(halves / 2) || ""}${halves % 2 ? "\u00bd" : ""}`;
  return `About ${amount} ${halves <= 2 ? "portion" : "portions"} in the bowl`;
}
