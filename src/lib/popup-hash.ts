/** Hash routing logic for popup dialogs (calibration, detection areas, settings).
 *
 * The main card listens for hash changes and opens the corresponding dialog. This keeps
 * in-card wizards synchronized with Bubble Card settings rows that live OUTSIDE the card
 * and navigate via hash (since they cannot reach the card's own hass-action listeners).
 */

/** The slice of a card config the hash routing reads (feeder and fountain cards both fit). */
export interface PopupHashConfig {
  settings_hash?: string;
  detection_areas_hash?: string;
  calibrate_hash?: string;
}

/** The pop-up hash the gear and tank taps navigate to, `#`-prefixed, or null when no
 * `settings_hash` is configured (the card then opens its own built-in settings instead). */
export function settingsPopupHash(config: PopupHashConfig | undefined): string | null {
  const hash = config?.settings_hash;
  if (!hash) return null;
  return hash.startsWith("#") ? hash : `#${hash}`;
}

/** Which popup dialog the current hash requests, or null if none.
 *
 * Respects configured hash overrides:
 * - `detection_areas_hash` (default `#detection-areas`)
 * - `calibrate_hash` (default `#calibrate`)
 *
 * `settings_hash` has no default: if configured, the gear navigates to an external dashboard;
 * it never opens an in-card panel. */
export function popupForHash(
  hash: string,
  config: PopupHashConfig | undefined,
): "calibrate" | "detection-areas" | null {
  if (!config) return null;

  const detectionAreasHash = config.detection_areas_hash ?? "#detection-areas";
  if (hash === detectionAreasHash) return "detection-areas";

  const calibrateHash = config.calibrate_hash ?? "#calibrate";
  if (hash === calibrateHash) return "calibrate";

  return null;
}
