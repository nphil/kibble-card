/** Kibble Fountain Card (`custom:kibble-fountain-card`) — sibling of `kibble-card` for the
 * Petkit Eversweet Ultra AI (W7H) water fountain ("Founty").
 *
 * Designed to live as a first-class tab inside the Kibble dashboard alongside the Feeder card:
 *  - Identical card shell, flush 16:9 live video hero, top-left status pill (`--kibble-live` dot),
 *    `<kibble-review-entry variant="chip">` review chip, top-right circular settings gear
 *    (with `settings_hash` set, the gear AND every tank tap open that Bubble Card pop-up and nothing
 *    else; Kibble's right-side settings drawer is only the fallback when `settings_hash` is unset),
 *    bottom-left `.name-chip`, and responsive container-query breakpoints (`<560px`, `560–1099px`,
 *    `>=1100px` 63%/37% split).
 *  - Sculptural Eversweet Ultra 2D illustration sitting cleanly on `--ha-card-background` (zero
 *    box-in-box chrome) with live water levels, cycle animations, and a minimal water-temperature
 *    glyph chip in the top-right corner (upgrading to an optional heater toggle when enabled).
 *  - Twin-height aligned Controls Deck: vertical 3-position Water flow selector (`Flow / Smart / Off`)
 *    matching the exact height and corner radius of the portrait vertical-draining Flush tray button.
 */

import { LitElement, css, html, nothing, unsafeCSS } from "lit";
import type { HomeAssistant } from "./types";
import { KIBBLE_AMBER, KIBBLE_AMBER_DARK, KIBBLE_LIVE } from "./styles/tokens";
import { mdiIcon } from "./lib/mdi-icons";
import { resolveEntryId } from "./lib/entry-id";
import { ImageUrlCache } from "./lib/image-cache";
import {
  CLEAN_TANK_LITERS,
  WASTE_TANK_LITERS,
  canTriggerFlush,
  deepCleanStageLabel,
  formatDeepCleanRemaining,
  FLOW_MODE_HINTS,
  alertMessages,
  describeWaterCalibration,
  flushStatusLine,
  formatOptionalTemp,
  formatTankEstimate,
  formatTankVolume,
  formatWaterTemp,
  fountainAttention,
  fountainHeadline,
  isDeepCleanHot,
  minutesToTimeValue,
  parseAlertCodes,
  parseCleanLevel,
  parseDeepCleanStage,
  parseFlowMode,
  timeStateToMinutes,
  parseTimestamp,
  pickNumber,
  quietHoursSummary,
  refillStatusLine,
  timeFormatFromHass,
  timeValueToMinutes,
  parseWasteLevel,
  parseWaterCalibration,
  presentCleanTank,
  presentWasteTank,
  type FountainActivity,
  type FountainFlowMode,
  type FountainSnapshot,
  waterCalibrationDetails,
} from "./lib/fountain-status";
import { popupForHash, settingsPopupHash } from "./lib/popup-hash";
import { resolveFountainEntities, type FountainEntities } from "./lib/resolve-entities";
import "./components/kibble-fountain-art";
import "./components/kibble-flush-button";
import "./components/kibble-live-hero";
import "./components/kibble-review-entry";
import "./components/kibble-detection-areas-dialog";
import "./kibble-deep-clean-card";

export interface KibbleFountainCardConfig {
  type: string;
  name?: string;
  device_id?: string;
  camera_entity?: string;
  scrypted_id?: string;
  scrypted_device_id?: string;
  /** Bubble Card pop-up the gear and every tank tap open; unset falls back to the built-in drawer. */
  settings_hash?: string;
  /** Hash that opens the camera detection-areas dialog (the pop-up's "Detection areas" row); default `#detection-areas`. */
  detection_areas_hash?: string;
  /** Optional Bubble Card pop-up hash for the Boiling Water Deep Clean wizard; unset opens the built-in modal. */
  deep_clean_hash?: string;
  temp_unit?: "F" | "C";
  /** Optional heater module toggle (defaults to false; user can also toggle inside Settings). */
  heater_module?: boolean;
  /** Optional explicit entity overrides (also supports preview snapshot injection). */
  entities?: {
    clean_level?: string;
    clean_percent?: string;
    waste_level?: string;
    waste_percent?: string;
    flow_mode?: string;
    activity?: string;
    water_temp?: string;
    heater_switch?: string;
    heating_binary?: string;
    child_lock?: string;
    tray_installed?: string;
    clean_installed?: string;
    waste_installed?: string;
    cube_days?: string;
    flush_button?: string;
    drain_button?: string;
    refill_button?: string;
    reset_cube_button?: string;
    night_vision?: string;
    tank_leds?: string;
    soc_temp?: string;
  };
}

const FLOW_MODES: ReadonlyArray<{
  value: Exclude<FountainFlowMode, "unknown">;
  label: string;
  hint: string;
  icon: ReturnType<typeof html>;
}> = [
  {
    value: "continuous",
    label: "Flow",
    hint: FLOW_MODE_HINTS.continuous,
    icon: html`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12,2.69L17.66,8.35C20.78,11.47 20.78,16.53 17.66,19.65C14.53,22.78 9.47,22.78 6.34,19.65C3.22,16.53 3.22,11.47 6.34,8.35L12,2.69Z"/></svg>`,
  },
  {
    value: "smart",
    label: "Smart",
    hint: FLOW_MODE_HINTS.smart,
    icon: html`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19,9L20.25,6.25L23,5L20.25,3.75L19,1L17.75,3.75L15,5L17.75,6.25L19,9M11.5,9.5L9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.75,17.75L15,19L17.75,20.25L19,23L20.25,20.25L23,19L20.25,17.75L19,15Z"/></svg>`,
  },
  {
    value: "intermittent",
    label: "Intermittent",
    hint: FLOW_MODE_HINTS.intermittent,
    icon: html`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/></svg>`,
  },
  {
    value: "off",
    label: "Off",
    hint: FLOW_MODE_HINTS.off,
    icon: html`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14,19H18V5H14M6,19H10V5H6V19Z"/></svg>`,
  },
];

export class KibbleFountainCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    previewSnapshot: { attribute: false },
    previewMeta: { attribute: false },
    _settingsOpen: { state: true },
    _settingsFocus: { state: true },
    _deepCleanOpen: { state: true },
    _detectionAreasOpen: { state: true },
    _heaterModuleOverride: { state: true },
    _busyLabel: { state: true },
    _heroControlsVisible: { state: true },
    _resetCalibrationArmed: { state: true },
  };

  declare hass: HomeAssistant | undefined;
  declare private _config: KibbleFountainCardConfig | undefined;
  declare previewSnapshot: FountainSnapshot | undefined;
  declare previewMeta: {
    firmware?: string;
    stack?: string;
    socTempC?: number | null;
    nightVision?: string;
    tankLeds?: string;
    pendingReviewCount?: number;
  } | undefined;
  declare private _settingsOpen: boolean;
  declare private _settingsFocus: "general" | "clean" | "waste";
  declare private _deepCleanOpen: boolean;
  declare private _detectionAreasOpen: boolean;
  declare private _heaterModuleOverride: boolean | null;
  declare private _busyLabel: string | null;
  declare private _heroControlsVisible: boolean;
  declare private _resetCalibrationArmed: boolean;
  private _resetCalibrationTimer: number | undefined;

  private _imageCache = new ImageUrlCache();

  constructor() {
    super();
    this._settingsOpen = false;
    this._settingsFocus = "general";
    this._deepCleanOpen = false;
    this._detectionAreasOpen = false;
    this._heaterModuleOverride = null;
    this._busyLabel = null;
    this._heroControlsVisible = true;
    this._resetCalibrationArmed = false;
  }

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("hashchange", this._onHashChange);
    window.addEventListener("location-changed", this._onHashChange);
    this._onHashChange();
  }

  /** The settings pop-up lives outside this card, so its "Detection areas" row navigates to
   * `detection_areas_hash`; opening the dialog here is how that row reaches it. */
  private _onHashChange = (): void => {
    if (popupForHash(window.location.hash, this._config) === "detection-areas") {
      this._detectionAreasOpen = true;
    }
  };

  /** Closes the dialog and clears its hash so a later `location-changed` cannot reopen it. */
  private _closeDetectionAreas(): void {
    this._detectionAreasOpen = false;
    if (popupForHash(window.location.hash, this._config) !== "detection-areas") return;
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("hashchange", this._onHashChange);
    window.removeEventListener("location-changed", this._onHashChange);
    this._imageCache.dispose();
    window.clearTimeout(this._resetCalibrationTimer);
  }

  static styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      --kibble-live: ${unsafeCSS(KIBBLE_LIVE)};
      --kibble-amber: ${unsafeCSS(KIBBLE_AMBER)};
      --kibble-amber-dark: ${unsafeCSS(KIBBLE_AMBER_DARK)};
      --kibble-hydro: #0284c7;
      --kibble-hydro-bright: #38bdf8;
      --kibble-hydro-ink: #ffffff;
      --kibble-rhythm: 14px;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    ha-card {
      overflow: hidden;
      height: 100%;
      display: block;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .container {
      container-type: inline-size;
      height: 100%;
    }

    /* Matches kibble-card.ts: one continuous card surface (zero seam between video & panel) */
    .root {
      display: grid;
      gap: 0;
      grid-template-columns: 1fr;
      grid-template-areas: "hero" "panel";
    }

    .side {
      display: contents;
    }

    .hero {
      grid-area: hero;
      position: relative;
      overflow: hidden;
      aspect-ratio: var(--kibble-hero-aspect, 16 / 9);
      background: #141923;
      border-radius: var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px) 0 0;
    }

    .hero-media {
      position: absolute;
      inset: 0;
    }

    .hero-media > * {
      display: block;
      width: 100%;
      height: 100%;
    }

    .hero-placeholder {
      width: 100%;
      height: 100%;
      background:
        radial-gradient(circle at 72% 28%, rgba(56, 189, 248, 0.16), transparent 54%),
        linear-gradient(150deg, #101722 0%, #172334 100%);
    }

    /* Exact kibble-card.ts hero overlays */
    .hero-status {
      position: absolute;
      top: 8px;
      left: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      max-width: calc(100% - 64px);
      width: fit-content;
      padding: 5px 10px 5px 8px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.48);
      color: #fff;
    }

    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--kibble-live);
      flex: 0 0 auto;
    }

    .live-dot[hidden] {
      display: none;
    }

    .hero-status-text {
      font-size: 13px;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .hero-review {
      position: absolute;
      top: 44px;
      left: 8px;
      font-size: 13px;
    }

    .gear-button {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: none;
      background: rgba(0, 0, 0, 0.42);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      cursor: pointer;
    }

    @media (prefers-reduced-motion: no-preference) {
      .gear-button {
        transition: opacity 200ms ease, background 150ms ease;
      }
    }

    .gear-button:hover {
      background: rgba(0, 0, 0, 0.62);
    }

    .gear-button:focus-visible {
      outline: 2px solid var(--kibble-hydro-bright);
      outline-offset: 2px;
    }

    .gear-button.idle-hidden {
      opacity: 0;
      pointer-events: none;
    }

    .name-chip {
      position: absolute;
      left: 12px;
      bottom: 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.48);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
    }

    .lock-dot {
      color: var(--kibble-amber);
      font-size: 12px;
      font-weight: 600;
    }

    /* Matches kibble-card.ts .panel: calm content column sitting directly on card surface */
    .panel {
      grid-area: panel;
      display: flex;
      flex-direction: column;
      min-height: 0;
      gap: var(--kibble-rhythm);
      width: 100%;
      max-width: 360px;
      margin: 0 auto;
      padding: var(--kibble-rhythm) 16px calc(var(--kibble-rhythm) + 2px);
    }

    .fountain-art {
      flex: 1 1 auto;
      min-height: 0;
    }

    .attention {
      padding: 9px 12px;
      border-radius: 10px;
      font-size: 13px;
      line-height: 1.35;
      font-weight: 500;
    }

    .attention[data-tone="warn"] {
      background: color-mix(in srgb, var(--kibble-amber-dark) 14%, transparent);
      color: var(--primary-text-color);
      border: 1px solid color-mix(in srgb, var(--kibble-amber-dark) 36%, transparent);
    }

    .attention[data-tone="alert"] {
      background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
      color: var(--primary-text-color);
      border: 1px solid color-mix(in srgb, var(--error-color, #db4437) 36%, transparent);
    }

    /* Twin-height controls deck: vertical Water flow selector + portrait Flush tray button */
    .controls {
      flex: none;
      display: flex;
      flex-direction: column;
      gap: var(--kibble-rhythm);
      width: 100%;
      min-width: 0;
    }

    .controls-deck {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
      gap: 10px;
      min-width: 0;
      align-items: stretch;
    }

    .flow-vertical {
      display: grid;
      grid-template-rows: repeat(4, minmax(46px, 1fr));
      gap: 3px;
      padding: 5px;
      border-radius: 14px;
      min-width: 0;
      background: color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }

    .flow-opt {
      appearance: none;
      display: flex;
      align-items: center;
      gap: 9px;
      min-height: 46px;
      min-width: 0;
      padding: 0 10px;
      border: none;
      border-radius: 10px;
      background: transparent;
      color: var(--secondary-text-color);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background 150ms ease, color 150ms ease;
    }

    .flow-opt > svg {
      opacity: 0.72;
      flex: 0 0 auto;
    }

    .flow-opt-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }

    @media (max-width: 380px) {
      .flow-opt {
        padding: 0 8px;
        gap: 0;
      }

      .flow-opt > svg {
        display: none;
      }
    }

    .flow-opt-label {
      font-size: 13.5px;
      font-weight: 600;
      line-height: 1.15;
      white-space: nowrap;
    }

    .flow-opt-hint {
      font-size: 11.5px;
      font-weight: 500;
      line-height: 1.2;
      opacity: 0.72;
      overflow-wrap: anywhere;
    }

    .flow-opt[aria-pressed="true"] {
      background: var(--kibble-hydro);
      color: var(--kibble-hydro-ink);
      box-shadow: 0 1px 4px rgba(2, 132, 199, 0.28);
    }

    .flow-opt[aria-pressed="true"] > svg,
    .flow-opt[aria-pressed="true"] .flow-opt-hint {
      opacity: 0.94;
    }

    .flow-opt:hover:not([aria-pressed="true"]):not(:disabled) {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6.5%, transparent);
    }

    .flow-opt:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: -2px;
    }

    .flow-opt:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    /* 560–1099px tablet tier (matches kibble-card.ts): video full width above side-by-side art + controls */
    @container (min-width: 560px) {
      .panel {
        flex-direction: row;
        align-items: center;
        max-width: 680px;
        gap: 18px;
      }
      .fountain-art {
        flex: 0 1 250px;
        max-width: 250px;
      }
      .controls {
        flex: 1 1 0%;
        width: auto;
        min-width: 0;
      }
    }

    /* >= 1100px wide desktop tier (matches kibble-card.ts): 63% video left, 37% panel right */
    @container (min-width: 1100px) {
      .root {
        grid-template-columns: 63% 1fr;
        grid-template-areas: "hero side";
        align-items: stretch;
      }
      .hero {
        grid-area: hero;
        border-radius: var(--ha-card-border-radius, 12px) 0 0 var(--ha-card-border-radius, 12px);
      }
      .side {
        grid-area: side;
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-width: 0;
      }
      .panel {
        flex-direction: column;
        align-items: stretch;
        max-width: none;
        gap: var(--kibble-rhythm);
      }
      .fountain-art {
        flex: 1 1 auto;
        max-width: none;
      }
      .controls {
        flex: none;
        width: 100%;
      }
    }

    /* Kibble right-side settings drawer — exact visual match with kibble-settings-dialog.ts */
    .drawer-host {
      position: fixed;
      inset: 0;
      z-index: 100;
    }

    .backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
    }

    .drawer {
      --_safe-top: max(env(safe-area-inset-top, 0px), var(--kibble-sim-safe-top, 0px));
      --_safe-right: max(env(safe-area-inset-right, 0px), var(--kibble-sim-safe-right, 0px));
      --_safe-bottom: max(env(safe-area-inset-bottom, 0px), var(--kibble-sim-safe-bottom, 0px));
      --_safe-left: max(env(safe-area-inset-left, 0px), var(--kibble-sim-safe-left, 0px));
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: min(420px, 100%);
      max-height: 100dvh;
      background: var(--ha-card-background, var(--card-background-color, #171e29));
      color: var(--primary-text-color);
      box-shadow: var(--ha-card-box-shadow, 0 2px 12px rgba(0, 0, 0, 0.35));
      display: flex;
      flex-direction: column;
      overflow: hidden;
      overscroll-behavior: contain;
    }

    /* Phones: a true full-width sheet, no sliver of the dashboard behind it. */
    @media (max-width: 600px) {
      .drawer {
        left: 0;
        width: 100%;
      }
    }

    .drawer header {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 56px;
      padding: calc(var(--_safe-top) + 4px) max(8px, var(--_safe-right)) 4px max(16px, var(--_safe-left));
      border-bottom: 1px solid var(--divider-color);
      background: inherit;
      z-index: 2;
    }

    .drawer h2 {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
    }

    .drawer-close {
      background: none;
      border: none;
      color: var(--primary-text-color);
      cursor: pointer;
      min-width: 48px;
      min-height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      border-radius: 50%;
    }

    .drawer-close:focus-visible,
    .drawer summary:focus-visible,
    .drawer .toggle-row:focus-visible,
    .drawer .outline-btn:focus-visible,
    .drawer .step-btn:focus-visible,
    .drawer .mini-seg-btn:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: 2px;
    }

    .drawer-body {
      flex: 1 1 auto;
      min-height: 0;
      min-width: 0;
      overflow-x: hidden;
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      padding: 4px max(16px, var(--_safe-right)) calc(24px + var(--_safe-bottom)) max(16px, var(--_safe-left));
      display: flex;
      flex-direction: column;
    }

    .drawer-body > .attention {
      margin: 12px 0 4px;
    }

    .drawer .sec {
      border-bottom: 1px solid var(--divider-color);
      min-width: 0;
    }

    .drawer .sec > summary {
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 52px;
      cursor: pointer;
    }

    .drawer .sec > summary::-webkit-details-marker {
      display: none;
    }

    .drawer .sec > summary::after {
      content: "";
      flex: 0 0 auto;
      width: 8px;
      height: 8px;
      margin-right: 6px;
      border-right: 2px solid var(--secondary-text-color);
      border-bottom: 2px solid var(--secondary-text-color);
      transform: rotate(45deg);
      transition: transform 150ms ease;
    }

    .drawer .sec[open] > summary::after {
      transform: rotate(-135deg);
    }

    .sec-body {
      padding: 0 0 16px;
      min-width: 0;
    }

    .care-group {
      padding: 6px 0;
      min-width: 0;
    }

    .care-group + .care-group {
      border-top: 1px solid color-mix(in srgb, var(--divider-color) 70%, transparent);
    }

    .drawer h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color);
    }

    .drawer .hint {
      margin: 0 0 10px;
      font-size: 13px;
      color: var(--secondary-text-color);
      line-height: 1.4;
    }

    .field-label {
      margin: 8px 0 0;
      font-size: 13px;
      color: var(--secondary-text-color);
    }

    .toggle-row {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      background: none;
      border: none;
      color: var(--primary-text-color);
      font: inherit;
      padding: 10px 0;
      min-height: 48px;
      cursor: pointer;
    }

    .toggle-row:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .toggle-copy {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
      text-align: left;
    }

    .toggle-label {
      font-size: 14.5px;
    }

    .toggle-sub {
      font-size: 12.5px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }

    .toggle-pill {
      width: 42px;
      height: 24px;
      border-radius: 12px;
      background: var(--divider-color);
      position: relative;
      transition: background-color 0.15s ease;
      flex: 0 0 auto;
    }

    .toggle-pill.on {
      background: var(--kibble-hydro);
    }

    .toggle-knob {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--ha-card-background, white);
      transition: transform 0.15s ease;
    }

    .toggle-pill.on .toggle-knob {
      transform: translateX(18px);
    }

    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(104px, 100%), 1fr));
      gap: 8px;
      margin-top: 10px;
    }

    .action-grid:empty {
      display: none;
    }

    .outline-btn {
      width: 100%;
      min-height: 48px;
      padding: 6px 8px;
      line-height: 1.2;
      border-radius: 8px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 150ms ease, border-color 150ms ease;
    }

    .outline-btn:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }

    .outline-btn.quiet {
      border-width: 1px;
      color: var(--secondary-text-color);
      font-weight: 500;
    }

    .outline-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }

    .primary-btn {
      width: 100%;
      min-height: 46px;
      border-radius: 8px;
      border: none;
      background: var(--kibble-hydro);
      color: var(--kibble-hydro-ink);
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 150ms ease;
    }

    .primary-btn:hover:not(:disabled) {
      opacity: 0.92;
    }

    .primary-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }

    .deep-clean-row {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      min-height: 54px;
      border-radius: 10px;
      border: 1.5px solid var(--divider-color);
      background: color-mix(in srgb, var(--primary-text-color) 3.5%, transparent);
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: background 150ms ease, border-color 150ms ease;
    }

    .deep-clean-row[data-active="true"] {
      background: color-mix(in srgb, var(--kibble-amber-dark) 13%, transparent);
      border-color: color-mix(in srgb, var(--kibble-amber-dark) 38%, transparent);
    }

    .deep-clean-row:hover {
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }

    .deep-clean-row[data-active="true"]:hover {
      background: color-mix(in srgb, var(--kibble-amber-dark) 18%, transparent);
    }

    .deep-clean-row:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: 2px;
    }

    .deep-clean-row-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .deep-clean-row-title {
      font-size: 14.5px;
      font-weight: 600;
      color: var(--primary-text-color);
    }

    .deep-clean-row-sub {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }

    .deep-clean-row-chevron {
      flex: 0 0 auto;
      font-size: 20px;
      color: var(--secondary-text-color);
      display: flex;
      align-items: center;
    }

    .wizard-host {
      position: fixed;
      inset: 0;
      z-index: 110;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .wizard-sheet {
      position: relative;
      z-index: 1;
      width: min(460px, 100%);
      max-width: 100%;
      max-height: calc(100dvh - 32px);
      background: var(--ha-card-background, var(--card-background-color, #171e29));
      color: var(--primary-text-color);
      border-radius: var(--ha-card-border-radius, 16px);
      box-shadow: var(--ha-card-box-shadow, 0 8px 32px rgba(0, 0, 0, 0.38));
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .wizard-sheet header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color);
      position: sticky;
      top: 0;
      background: inherit;
      z-index: 2;
    }

    .wizard-sheet h2 {
      margin: 0;
      font-size: 17px;
      font-weight: 600;
    }

    .wizard-body {
      padding: 12px 16px 20px;
      overflow-y: auto;
      overflow-x: hidden;
      flex: 1 1 auto;
      min-width: 0;
    }

    @media (max-width: 680px) {
      .wizard-host {
        padding: 0;
      }
      .wizard-sheet {
        width: 100%;
        max-width: 100%;
        height: 100dvh;
        max-height: 100dvh;
        border-radius: 0;
      }
      .wizard-sheet header {
        padding-top: calc(12px + env(safe-area-inset-top, 0px));
      }
      .wizard-body {
        padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
      }
    }

    .mini-seg {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      margin: 6px 0 10px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }

    .mini-seg-btn {
      appearance: none;
      min-height: 44px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--secondary-text-color);
      font: 600 13px/1 inherit;
      cursor: pointer;
    }

    .mini-seg-btn[aria-pressed="true"] {
      background: var(--kibble-hydro);
      color: #fff;
    }

    .mini-seg-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .stepper-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px 12px;
      min-height: 52px;
      padding: 4px 0;
    }

    .effect-select {
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 7%, var(--card-background-color, transparent));
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 16%, transparent);
      border-radius: 10px;
      padding: 6px 10px;
      cursor: pointer;
    }

    .stepper-label {
      flex: 1 1 130px;
      min-width: 0;
      font-size: 14.5px;
      color: var(--primary-text-color);
    }

    .stepper-ctrl {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .step-btn {
      appearance: none;
      width: 44px;
      height: 44px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
      color: var(--primary-text-color);
      font: 600 16px/1 inherit;
      cursor: pointer;
    }

    .step-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .step-val {
      min-width: 64px;
      max-width: 96px;
      text-align: center;
      font-size: 13.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
    }

    .stat-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .stat-row {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 2px 12px;
      font-size: 14px;
      min-width: 0;
    }

    .stat-v {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      min-width: 0;
      margin-left: auto;
      text-align: right;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    .stat-sub {
      font-size: 12px;
      font-weight: 400;
      color: var(--secondary-text-color);
    }

    .outline-btn[data-armed="true"] {
      border-color: var(--error-color, #db4437);
      color: var(--error-color, #db4437);
    }

    .stat-k {
      flex: 0 0 auto;
      color: var(--secondary-text-color);
    }

    .time-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr));
      gap: 8px;
      padding: 2px 0 8px;
    }

    .time-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12.5px;
      color: var(--secondary-text-color);
      min-width: 0;
    }

    .time-field input {
      font: inherit;
      font-size: 15px;
      min-height: 44px;
      min-width: 0;
      width: 100%;
      color: var(--primary-text-color);
      color-scheme: inherit;
      background: color-mix(in srgb, var(--primary-text-color) 7%, var(--card-background-color, transparent));
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 16%, transparent);
      border-radius: 10px;
      padding: 6px 10px;
    }

    .time-field input:disabled {
      opacity: 0.45;
    }

    .effect-select {
      min-height: 44px;
      max-width: 100%;
    }

    .step-val[data-empty="true"] {
      font-size: 12.5px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .alert-banner {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .alert-lines {
      flex: 1 1 auto;
      min-width: 0;
    }

    .alert-lines p {
      margin: 0;
    }

    .alert-lines p + p {
      margin-top: 4px;
    }

    .alert-clear {
      flex: 0 0 auto;
      min-width: 64px;
      min-height: 44px;
      padding: 0 14px;
      border-radius: 8px;
      border: 1.5px solid color-mix(in srgb, var(--error-color, #db4437) 60%, transparent);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .alert-clear:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: 2px;
    }

    .device-link {
      margin-top: 14px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: none;
      border: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      padding: 8px 0;
      min-height: 44px;
      align-self: flex-start;
    }
  `;

  setConfig(config: KibbleFountainCardConfig): void {
    this._config = { ...config };
  }

  getCardSize(): number {
    return 6;
  }

  private _resolved(): FountainEntities | null {
    const deviceId = this._config?.device_id;
    if (!deviceId || !this.hass?.entities) return null;
    return resolveFountainEntities(this.hass.entities, deviceId);
  }

  private _entryId(): string | undefined {
    const deviceId = this._config?.device_id;
    if (!deviceId || !this.hass?.devices) return undefined;
    return resolveEntryId(this.hass.devices, deviceId);
  }

  private _entities() {
    const auto = this._resolved();
    const cfg = this._config?.entities;
    return {
      camera: this._config?.camera_entity ?? auto?.camera,
      clean_level: cfg?.clean_level ?? auto?.cleanLevel,
      clean_percent: cfg?.clean_percent,
      waste_level: cfg?.waste_level ?? auto?.wasteLevel,
      waste_percent: cfg?.waste_percent,
      flow_mode: cfg?.flow_mode ?? auto?.flowMode,
      activity: cfg?.activity ?? auto?.activity,
      drinking: auto?.drinking,
      water_temp: cfg?.water_temp ?? auto?.waterTemp,
      heater_switch: cfg?.heater_switch ?? auto?.heaterSwitch,
      heating_binary: cfg?.heating_binary ?? auto?.heatingBinary,
      child_lock: cfg?.child_lock ?? auto?.childLock,
      tray_installed: cfg?.tray_installed ?? auto?.trayInstalled,
      clean_installed: cfg?.clean_installed ?? auto?.cleanInstalled,
      waste_installed: cfg?.waste_installed ?? auto?.wasteInstalled,
      cube_days: cfg?.cube_days ?? auto?.cubeDays,
      flush_button: cfg?.flush_button ?? auto?.flushButton,
      turbo_flush_button: auto?.turboFlushButton,
      drain_button: cfg?.drain_button ?? auto?.drainButton,
      refill_button: cfg?.refill_button ?? auto?.refillButton,
      reset_cube_button: cfg?.reset_cube_button ?? auto?.resetCubeButton,
      reset_lift_button: auto?.resetLiftButton,
      reset_pump_button: auto?.resetPumpButton,
      reset_water_calibration_button: auto?.resetWaterCalibrationButton,
      clean_tank_refilled_button: auto?.cleanTankRefilledButton,
      auto_flush: auto?.autoFlush,
      auto_refill: auto?.autoRefill,
      flush_intensity: auto?.flushIntensity,
      flush_interval: auto?.flushInterval,
      water_change_cycle: auto?.waterChangeCycle,
      clean_tank_light: auto?.cleanTankLight,
      waste_tank_light: auto?.wasteTankLight,
      deep_clean_start: auto?.deepCleanStart,
      deep_clean_confirm: auto?.deepCleanConfirm,
      deep_clean_stop: auto?.deepCleanStop,
      do_not_disturb: auto?.doNotDisturb,
      drink_detection: auto?.drinkDetection,
      status_leds: auto?.statusLeds,
      beeps: auto?.beeps,
      auto_water_change: auto?.autoWaterChange,
      quiet_from: auto?.quietFrom,
      quiet_until: auto?.quietUntil,
      flow_on: auto?.flowOnMinutes,
      flow_off: auto?.flowOffMinutes,
      next_flush: auto?.nextFlush,
      last_refill: auto?.lastRefill,
      problem: auto?.problem,
      clear_alerts_button: auto?.clearAlertsButton,
      firmware: auto?.firmware,
      microphone: auto?.microphone,
      cloud_switch: auto?.cloudSwitch,
      target_temp: auto?.targetTemp,
      night_vision: cfg?.night_vision ?? auto?.nightVision,
      time_display: auto?.timeDisplay,
      soc_temp: cfg?.soc_temp ?? auto?.socTemp,
      dc_voltage: auto?.dcVoltage,
      last_seen_pet: auto?.lastSeenPet,
    };
  }

  private _stateOf(entityId: string | undefined): string | undefined {
    if (!entityId || !this.hass) return undefined;
    const raw = this.hass.states[entityId]?.state;
    if (raw === "unavailable" || raw === "unknown") return undefined;
    return raw;
  }

  private _numOf(entityId: string | undefined): number | null {
    const raw = this._stateOf(entityId);
    if (raw === undefined) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  }

  /** Reads a temperature entity normalized to °C, respecting HA's unit_of_measurement (°F vs °C). */
  private _tempCOf(entityId: string | undefined): number | null {
    const n = this._numOf(entityId);
    if (n === null || !entityId || !this.hass) return n;
    const unit = String(this.hass.states[entityId]?.attributes?.unit_of_measurement ?? "");
    if (unit.includes("F")) return ((n - 32) * 5) / 9;
    return n;
  }

  private _boolOf(entityId: string | undefined): boolean | null {
    const raw = this._stateOf(entityId);
    if (raw === undefined) return null;
    return raw === "on" || raw === "true";
  }

  private _attrNumOf(entityId: string | undefined, attr: string): number | null {
    if (!entityId || !this.hass) return null;
    const raw = this.hass.states[entityId]?.attributes?.[attr];
    if (typeof raw === "number" && Number.isFinite(raw)) return raw;
    if (typeof raw === "string") {
      const n = Number(raw);
      return Number.isFinite(n) ? n : null;
    }
    return null;
  }

  private _snapshot(): FountainSnapshot {
    if (this.previewSnapshot) return this.previewSnapshot;
    const e = this._entities();
    const rawAct = (this._stateOf(e.activity) ?? "idle").toLowerCase();
    const validActs: FountainActivity[] = [
      "idle",
      "circulating",
      "refilling",
      "draining",
      "flushing",
      "drinking",
      "offline",
    ];
    let activity: FountainActivity = validActs.includes(rawAct as FountainActivity)
      ? (rawAct as FountainActivity)
      : "idle";
    // The activity sensor exists but HA reports it unavailable: the fountain is unreachable,
    // not idle.
    if (e.activity && this.hass?.states[e.activity]?.state === "unavailable") activity = "offline";
    if (activity === "idle" && this._boolOf(e.drinking) === true) {
      activity = "drinking";
    }
    const flowMode = parseFlowMode(this._stateOf(e.flow_mode));
    const heaterEnabled = this._boolOf(e.heater_switch) === true;
    const cleanPercent = this._numOf(e.clean_percent) ?? this._attrNumOf(e.clean_level, "percent");
    const wastePercent = this._numOf(e.waste_percent) ?? this._attrNumOf(e.waste_level, "percent");
    const drinkingCat = activity === "drinking" ? (this._stateOf(e.last_seen_pet) ?? null) : null;
    const activityAttrs = e.activity && this.hass ? this.hass.states[e.activity]?.attributes : undefined;
    const deepCleanStage = parseDeepCleanStage(activityAttrs?.deep_clean_stage);
    const deepCleanRemainingS = this._attrNumOf(e.activity, "deep_clean_remaining_s");
    const cleanAttrs = e.clean_level && this.hass ? this.hass.states[e.clean_level]?.attributes : undefined;
    const wasteAttrs = e.waste_level && this.hass ? this.hass.states[e.waste_level]?.attributes : undefined;
    const trackingOf = (attrs: Record<string, unknown> | undefined): boolean | null =>
      typeof attrs?.tracking === "boolean" ? attrs.tracking : null;
    return {
      online: activity !== "offline",
      cleanLevel: parseCleanLevel(this._stateOf(e.clean_level)),
      cleanPercent,
      wasteLevel: parseWasteLevel(this._stateOf(e.waste_level)),
      wastePercent,
      trayInstalled: this._boolOf(e.tray_installed),
      cleanTankInstalled: this._boolOf(e.clean_installed),
      wasteTankInstalled: this._boolOf(e.waste_installed),
      flowMode,
      activity,
      waterTempC: this._tempCOf(e.water_temp),
      heaterInstalled: Boolean(e.heater_switch),
      heaterEnabled,
      heatingNow: this._boolOf(e.heating_binary) === true || heaterEnabled,
      childLock: this._boolOf(e.child_lock) === true,
      cubeDaysLeft: this._numOf(e.cube_days),
      drinkingNowCat: drinkingCat,
      lastDrinkSummary: null,
      deepCleanStage,
      deepCleanRemainingS,
      cleanLiters: this._attrNumOf(e.clean_level, "estimated_liters"),
      wasteLiters: this._attrNumOf(e.waste_level, "estimated_liters"),
      wasteCapacityLiters: this._attrNumOf(e.waste_level, "capacity_liters"),
      cleanTracking: trackingOf(cleanAttrs),
      wasteTracking: trackingOf(wasteAttrs),
      waterCalibration: parseWaterCalibration(cleanAttrs),
    };
  }

  private _callService(domain: string, service: string, data: Record<string, unknown>) {
    this.dispatchEvent(
      new CustomEvent("fountain-action", {
        detail: { domain, service, data },
        bubbles: true,
        composed: true,
      }),
    );
    if (this.hass) {
      void this.hass.callService(domain, service, data);
    }
  }

  private _setFlowMode(mode: Exclude<FountainFlowMode, "unknown">) {
    const entityId = this._entities().flow_mode;
    this._callService("select", "select_option", { entity_id: entityId ?? "select.founty_water_flow", option: mode });
  }

  private _toggleHeater(snap: FountainSnapshot) {
    const entityId = this._entities().heater_switch;
    this._callService("switch", snap.heaterEnabled ? "turn_off" : "turn_on", {
      entity_id: entityId ?? "switch.founty_water_heater",
    });
  }

  private _toggleChildLock(snap: FountainSnapshot) {
    const entityId = this._entities().child_lock;
    this._callService("switch", snap.childLock ? "turn_off" : "turn_on", {
      entity_id: entityId ?? "switch.founty_child_lock",
    });
  }

  private _setTankLightMode(entityId: string | undefined, fallback: string, mode: string) {
    const target = entityId ?? fallback;
    if (mode === "Off") {
      void this.hass?.callService("light", "turn_off", { entity_id: target });
    } else {
      void this.hass?.callService("light", "turn_on", { entity_id: target, effect: mode });
    }
  }

  private _tankLightMode(entityId: string | undefined): string {
    if (!entityId || !this.hass) return "Auto";
    const st = this.hass.states[entityId];
    if (!st || st.state === "off") return "Off";
    const eff = st.attributes?.effect;
    return typeof eff === "string" && eff.trim() ? eff : "Solid";
  }

  private _tankLightEffects(entityId: string | undefined): string[] {
    const raw = entityId ? this.hass?.states[entityId]?.attributes?.effect_list : undefined;
    const list = Array.isArray(raw) && raw.length > 0
      ? raw.map(String)
      : ["Auto", "Solid", "Breathe", "Slow breathe", "Slow blink", "Blink", "Fast blink", "Flash"];
    return ["Off", ...list];
  }

  private _toggleSwitch(entityId: string | undefined, fallback: string, current: boolean) {
    this._callService("switch", current ? "turn_off" : "turn_on", {
      entity_id: entityId ?? fallback,
    });
  }

  private _selectOption(entityId: string | undefined, fallback: string, option: string) {
    this._callService("select", "select_option", {
      entity_id: entityId ?? fallback,
      option,
    });
  }

  private _pressButton(entityId: string | undefined, fallback: string) {
    this._callService("button", "press", { entity_id: entityId ?? fallback });
  }

  private _setNumber(entityId: string | undefined, fallback: string, value: number) {
    this._callService("number", "set_value", { entity_id: entityId ?? fallback, value });
  }

  private _heaterModuleActive(snap: FountainSnapshot): boolean {
    if (this._heaterModuleOverride !== null) return this._heaterModuleOverride;
    if (this._config?.heater_module !== undefined) return Boolean(this._config.heater_module);
    return snap.heaterInstalled;
  }

  private _toggleHeaterModule(current: boolean) {
    this._heaterModuleOverride = !current;
    this.dispatchEvent(
      new CustomEvent("fountain-heater-module-changed", {
        detail: { enabled: this._heaterModuleOverride },
        bubbles: true,
        composed: true,
      }),
    );
  }

  /** Two-tap confirm: the first tap arms the button for 4 s, the second one forgets what was learned. */
  private _resetWaterCalibration() {
    if (!this._resetCalibrationArmed) {
      this._resetCalibrationArmed = true;
      window.clearTimeout(this._resetCalibrationTimer);
      this._resetCalibrationTimer = window.setTimeout(() => {
        this._resetCalibrationArmed = false;
      }, 4000);
      return;
    }
    window.clearTimeout(this._resetCalibrationTimer);
    this._resetCalibrationArmed = false;
    this._pressButton(
      this._entities().reset_water_calibration_button,
      "button.founty_reset_water_level_calibration",
    );
  }

  private _onFlushConfirmed() {
    this._busyLabel = "Flushing…";
    this._pressButton(this._entities().flush_button, "button.founty_flush_tray");
    window.setTimeout(() => {
      this._busyLabel = null;
    }, 1800);
  }

  private _openSettings(focus: "general" | "clean" | "waste" = "general") {
    const hash = settingsPopupHash(this._config);
    if (hash) {
      window.history.pushState(null, "", hash);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
      return;
    }
    this._settingsFocus = focus;
    this._settingsOpen = true;
  }

  private _closeSettings() {
    this._settingsOpen = false;
  }

  private _openDeepCleanWizard() {
    this._settingsOpen = false;
    if (this._config?.deep_clean_hash) {
      const hash = this._config.deep_clean_hash.startsWith("#")
        ? this._config.deep_clean_hash
        : `#${this._config.deep_clean_hash}`;
      window.history.pushState(null, "", hash);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
      return;
    }
    this._deepCleanOpen = true;
  }

  private _closeDeepCleanWizard() {
    this._deepCleanOpen = false;
  }

  private _openDevicePage() {
    const deviceId = this._config?.device_id;
    if (!deviceId) return;
    window.history.pushState(null, "", `/config/devices/device/${deviceId}`);
    window.dispatchEvent(new CustomEvent("location-changed"));
    this._settingsOpen = false;
  }

  private _onHeroOverlayIdleChanged = (ev: CustomEvent<{ visible: boolean }>) => {
    this._heroControlsVisible = ev.detail.visible;
  };

  private _onMediaAspectChanged = (ev: CustomEvent<{ width: number; height: number }>) => {
    const { width, height } = ev.detail;
    if (width > 0 && height > 0) {
      this.style.setProperty("--kibble-hero-aspect", String(width / height));
    }
  };

  private _resolveTitle(): string {
    if (this._config?.name?.trim()) return this._config.name.trim();
    const deviceId = this._config?.device_id;
    const devices = (this.hass as unknown as { devices?: Record<string, { name?: string | null; name_by_user?: string | null }> } | undefined)?.devices;
    if (deviceId && devices?.[deviceId]) {
      const devName = devices[deviceId].name_by_user || devices[deviceId].name;
      if (devName?.trim()) return devName.trim();
    }
    return "Founty";
  }

  render() {
    const ents = this._entities();
    const snap = this._snapshot();
    const darkMode = Boolean(this.hass?.themes?.darkMode);
    const title = this._resolveTitle();
    const headline = fountainHeadline(snap);
    const attention = fountainAttention(snap);
    const flushGate = canTriggerFlush(snap);
    const tempUnit = this._config?.temp_unit ?? "F";
    const tempText = formatWaterTemp(snap.waterTempC, tempUnit);
    const hasHeater = this._heaterModuleActive(snap);
    const clean = presentCleanTank(snap.cleanLevel, snap.cleanPercent, snap.cleanTankInstalled);
    const waste = presentWasteTank(snap.wasteLevel, snap.wastePercent, snap.wasteTankInstalled);
    const entryId = this._entryId();
    const scryptedId = this._config?.scrypted_id ?? this._config?.scrypted_device_id;

    const flushPending =
      Boolean(this._busyLabel) ||
      snap.activity === "flushing" ||
      snap.activity === "draining" ||
      snap.activity === "refilling";
    const flushLabel =
      snap.activity === "flushing"
        ? "Flushing"
        : snap.activity === "draining"
          ? "Draining"
          : snap.activity === "refilling"
            ? "Refilling"
            : "Flush tray";
    const flushSublabel = !flushGate.allowed && !flushPending ? flushGate.reason ?? "Unavailable" : "Hold to flush";

    return html`
      <ha-card>
        <div class="container">
          <div class="root">
            <!-- Flush 16:9 Live Camera Hero (matches kibble-card.ts) -->
            <div class="hero">
              <div class="hero-media">
                ${this.hass && (ents.camera || scryptedId)
                  ? html`
                      <kibble-live-hero
                        .hass=${this.hass}
                        .cache=${this._imageCache}
                        .cameraEntity=${ents.camera}
                        .scryptedId=${scryptedId}
                        .entryId=${entryId}
                        .externalPin=${this._settingsOpen || this._deepCleanOpen}
                        @overlay-idle-changed=${this._onHeroOverlayIdleChanged}
                        @media-aspect-changed=${this._onMediaAspectChanged}
                      ></kibble-live-hero>
                    `
                  : html`<div class="hero-placeholder"></div>`}
              </div>

              <div class="hero-status">
                <span class="live-dot" ?hidden=${!snap.online}></span>
                <span class="hero-status-text">${headline}</span>
              </div>

              ${this.hass && entryId
                ? html`
                    <div class="hero-review">
                      <kibble-review-entry
                        variant="chip"
                        deviceMode="fountain"
                        .hass=${this.hass}
                        .entryId=${entryId}
                        .cache=${this._imageCache}
                      ></kibble-review-entry>
                    </div>
                  `
                : nothing}

              <button
                type="button"
                class="gear-button ${this._heroControlsVisible ? "" : "idle-hidden"}"
                aria-label="Settings"
                @click=${() => this._openSettings("general")}
              >
                ${mdiIcon("cog")}
              </button>

              <div class="name-chip">
                <span>${title}</span>
                ${snap.childLock ? html`<span class="lock-dot">· Locked</span>` : nothing}
              </div>
            </div>

            <!-- Calm Side/Bottom Hardware & Controls Panel (matches kibble-card.ts) -->
            <div class="side">
              <div class="panel">
                <kibble-fountain-art
                  class="fountain-art"
                  .darkMode=${darkMode}
                  .online=${snap.online}
                  .cleanLevel=${snap.cleanLevel}
                  .cleanPercent=${snap.cleanPercent}
                  .cleanInstalled=${snap.cleanTankInstalled}
                  .wasteLevel=${snap.wasteLevel}
                  .wastePercent=${snap.wastePercent}
                  .wasteInstalled=${snap.wasteTankInstalled}
                  .trayInstalled=${snap.trayInstalled}
                  .activity=${snap.activity}
                  .heatingNow=${hasHeater && snap.heatingNow}
                  .childLock=${snap.childLock}
                  .nightVision=${this.previewMeta?.nightVision === "night"}
                  .waterTempText=${tempText}
                  .hasHeater=${hasHeater}
                  .heaterEnabled=${snap.heaterEnabled}
                  @tank-detail-requested=${(ev: CustomEvent<{ tank: "clean" | "waste" }>) =>
                    this._openSettings(ev.detail.tank)}
                  @heater-toggle-requested=${() => this._toggleHeater(snap)}
                ></kibble-fountain-art>

                <div class="controls">
                  ${this._renderAlertBanner(ents)}
                  ${attention
                    ? html`<div class="attention" data-tone=${attention.tone} role="status">${attention.message}</div>`
                    : nothing}

                  <div class="controls-deck">
                    <div class="flow-vertical" role="group" aria-label="Water flow mode">
                      ${FLOW_MODES.map(
                        (m) => html`
                          <button
                            type="button"
                            class="flow-opt"
                            aria-pressed=${String(snap.flowMode === m.value)}
                            ?disabled=${!snap.online}
                            @click=${() => this._setFlowMode(m.value)}
                          >
                            ${m.icon}
                            <span class="flow-opt-text">
                              <span class="flow-opt-label">${m.label}</span>
                              <span class="flow-opt-hint">${m.hint}</span>
                            </span>
                          </button>
                        `,
                      )}
                    </div>

                    <kibble-flush-button
                      .label=${flushLabel}
                      .sublabel=${flushSublabel}
                      .disabled=${!flushGate.allowed}
                      .pending=${flushPending}
                      @flush-confirmed=${this._onFlushConfirmed}
                    ></kibble-flush-button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ha-card>

      ${this._settingsOpen ? this._renderSettingsDrawer(snap, clean, waste, tempText, hasHeater, ents.camera, entryId) : nothing}

      ${this._deepCleanOpen ? this._renderDeepCleanModal() : nothing}

      ${this.hass && ents.camera && entryId
        ? html`
            <kibble-detection-areas-dialog
              .hass=${this.hass}
              .cameraEntity=${ents.camera}
              .entryId=${entryId}
              ?open=${this._detectionAreasOpen}
              @close-requested=${() => this._closeDetectionAreas()}
            ></kibble-detection-areas-dialog>
          `
        : nothing}
    `;
  }

  /** Preview harness without a real device: every row shows, with sensible defaults. */
  private _previewMode(): boolean {
    return Boolean(this.previewSnapshot) && !this._config?.device_id;
  }

  /** A row is shown only when its entity exists (or in the device-less preview). */
  private _has(entityId: string | undefined): boolean {
    return this._previewMode() || Boolean(entityId);
  }

  private _timeFormat() {
    const h = this.hass as unknown as
      | { locale?: { language?: string; time_format?: string; time_zone?: string }; config?: { time_zone?: string } }
      | undefined;
    return timeFormatFromHass(h?.locale, h?.config?.time_zone);
  }

  private _attrOf(entityId: string | undefined, attr: string): unknown {
    if (!entityId || !this.hass) return undefined;
    return this.hass.states[entityId]?.attributes?.[attr];
  }

  private _timeOf(entityId: string | undefined): Date | null {
    return parseTimestamp(this._stateOf(entityId));
  }

  /** Plain sentences for the fountain's active alerts (empty when all is well). */
  private _alerts(ents: ReturnType<KibbleFountainCard["_entities"]>): string[] {
    if (this._boolOf(ents.problem) !== true) return [];
    const codes = parseAlertCodes(this._attrOf(ents.problem, "alerts"));
    return alertMessages(codes.length ? codes : ["unknown"]);
  }

  private _renderAlertBanner(ents: ReturnType<KibbleFountainCard["_entities"]>) {
    const lines = this._alerts(ents);
    if (!lines.length) return nothing;
    return html`
      <div class="attention alert-banner" data-tone="alert" role="alert">
        <div class="alert-lines">${lines.map((l) => html`<p>${l}</p>`)}</div>
        ${ents.clear_alerts_button
          ? html`<button
              type="button"
              class="alert-clear"
              @click=${() => this._pressButton(ents.clear_alerts_button, "button.founty_clear_alerts")}
            >
              Clear
            </button>`
          : nothing}
      </div>
    `;
  }

  /** One switch row: label, optional one-line status, and the pill. Hidden without an entity. */
  private _toggleRow(
    snap: FountainSnapshot,
    label: string,
    entityId: string | undefined,
    fallback: string,
    opts: { sub?: string | null; defaultOn?: boolean } = {},
  ) {
    if (!this._has(entityId)) return nothing;
    const value = this._boolOf(entityId);
    const broken = Boolean(entityId) && value === null;
    const on = value ?? opts.defaultOn ?? false;
    const sub = broken ? "Not available right now" : opts.sub;
    return html`
      <button
        type="button"
        class="toggle-row"
        role="switch"
        aria-checked=${String(on)}
        ?disabled=${!snap.online || broken}
        @click=${() => this._toggleSwitch(entityId, fallback, on)}
      >
        <span class="toggle-copy">
          <span class="toggle-label">${label}</span>
          ${sub ? html`<span class="toggle-sub">${sub}</span>` : nothing}
        </span>
        <span class="toggle-pill ${on ? "on" : ""}"><span class="toggle-knob"></span></span>
      </button>
    `;
  }

  /** A − value + row. Hidden without an entity; reads "Unavailable" (controls off) when the state is unusable. */
  private _stepperRow(
    snap: FountainSnapshot,
    label: string,
    entityId: string | undefined,
    fallback: string,
    range: { min: number; max: number; unit: string; defaultValue: number },
  ) {
    if (!this._has(entityId)) return nothing;
    const raw = this._numOf(entityId);
    const broken = Boolean(entityId) && raw === null;
    const value = raw ?? (broken ? null : range.defaultValue);
    const dis = !snap.online || value === null;
    return html`
      <div class="stepper-row">
        <span class="stepper-label">${label}</span>
        <div class="stepper-ctrl">
          <button
            type="button"
            class="step-btn"
            aria-label=${`Decrease ${label.toLowerCase()}`}
            ?disabled=${dis || (value ?? 0) <= range.min}
            @click=${() => this._setNumber(entityId, fallback, Math.max(range.min, (value ?? range.min) - 1))}
          >
            −
          </button>
          <span class="step-val" data-empty=${String(value === null)}>
            ${value === null ? "Unavailable" : `${Math.round(value)} ${range.unit}`}
          </span>
          <button
            type="button"
            class="step-btn"
            aria-label=${`Increase ${label.toLowerCase()}`}
            ?disabled=${dis || (value ?? 0) >= range.max}
            @click=${() => this._setNumber(entityId, fallback, Math.min(range.max, (value ?? range.max) + 1))}
          >
            +
          </button>
        </div>
      </div>
    `;
  }

  private _onQuietTime(which: "from" | "till", ents: ReturnType<KibbleFountainCard["_entities"]>, ev: Event) {
    const value = (ev.target as HTMLInputElement).value;
    if (timeValueToMinutes(value) === null) return;
    const entityId = which === "from" ? ents.quiet_from : ents.quiet_until;
    if (!entityId) return;
    this._callService("time", "set_value", { entity_id: entityId, time: `${value}:00` });
  }

  private _renderQuietHours(snap: FountainSnapshot, ents: ReturnType<KibbleFountainCard["_entities"]>, fmt: ReturnType<KibbleFountainCard["_timeFormat"]>) {
    const hasTimes = this._has(ents.quiet_from) && this._has(ents.quiet_until);
    if (!this._has(ents.do_not_disturb) && !hasTimes) return nothing;
    const from = timeStateToMinutes(this._stateOf(ents.quiet_from));
    const till = timeStateToMinutes(this._stateOf(ents.quiet_until));
    const known = from !== null && till !== null;
    const shown = known ? { from, till } : this._previewMode() && !hasTimes ? { from: 1320, till: 420 } : null;
    const summary = shown ? quietHoursSummary(shown.from, shown.till, fmt) : null;
    return html`
      <div class="care-group">
        ${this._toggleRow(snap, "Quiet hours", ents.do_not_disturb, "switch.founty_quiet_hours", {
          sub: summary ? `No beeps, flushes or water changes · ${summary}` : "No beeps, flushes or water changes",
        })}
        ${hasTimes
          ? html`
              <div class="time-row">
                <label class="time-field">
                  <span>From</span>
                  <input
                    type="time"
                    .value=${minutesToTimeValue(from) ?? ""}
                    ?disabled=${!snap.online || from === null}
                    @change=${(ev: Event) => this._onQuietTime("from", ents, ev)}
                  />
                </label>
                <label class="time-field">
                  <span>Until</span>
                  <input
                    type="time"
                    .value=${minutesToTimeValue(till) ?? ""}
                    ?disabled=${!snap.online || till === null}
                    @change=${(ev: Event) => this._onQuietTime("till", ents, ev)}
                  />
                </label>
              </div>
              ${known ? nothing : html`<p class="hint">Quiet hours times are not available right now.</p>`}
            `
          : nothing}
      </div>
    `;
  }

  private _renderAutomaticCare(snap: FountainSnapshot, ents: ReturnType<KibbleFountainCard["_entities"]>) {
    const now = new Date();
    const fmt = this._timeFormat();
    const preview = this._previewMode();
    const autoRefill = this._boolOf(ents.auto_refill) ?? preview;
    const autoFlush = this._boolOf(ents.auto_flush) ?? preview;
    const refillSub = refillStatusLine({
      enabled: autoRefill,
      lastRefill: this._timeOf(ents.last_refill),
      waiting: this._stringAttr(ents.last_refill, "waiting_for"),
      pausedUntil: parseTimestamp(this._attrOf(ents.last_refill, "paused_until")),
      now,
      fmt,
    });
    const flushSub = flushStatusLine({
      enabled: autoFlush,
      nextFlush: this._timeOf(ents.next_flush),
      waiting: this._stringAttr(ents.next_flush, "waiting_for"),
      now,
      fmt,
    });
    const flushIntensity = (this._stateOf(ents.flush_intensity) ?? (preview ? "standard" : "")).toLowerCase();
    const waterChangeDays = this._numOf(ents.water_change_cycle);
    return html`
      <div class="care-group">
        ${this._toggleRow(snap, "Auto refill", ents.auto_refill, "switch.founty_auto_refill", { sub: refillSub })}
      </div>
      <div class="care-group">
        ${this._toggleRow(snap, "Auto flush", ents.auto_flush, "switch.founty_auto_flush", { sub: flushSub })}
        ${this._stepperRow(snap, "Flush every", ents.flush_interval, "number.founty_flush_interval", {
          min: 1,
          max: 72,
          unit: "h",
          defaultValue: 24,
        })}
        ${this._has(ents.flush_intensity)
          ? html`
              <p class="field-label">Flush strength</p>
              <div class="mini-seg" role="group" aria-label="Flush strength">
                ${(["gentle", "standard", "turbo"] as const).map(
                  (lvl) => html`
                    <button
                      type="button"
                      class="mini-seg-btn"
                      aria-pressed=${String(flushIntensity === lvl)}
                      ?disabled=${!snap.online || (Boolean(ents.flush_intensity) && !this._stateOf(ents.flush_intensity))}
                      @click=${() => this._selectOption(ents.flush_intensity, "select.founty_flush_intensity", lvl)}
                    >
                      ${lvl === "gentle" ? "Gentle" : lvl === "standard" ? "Standard" : "Turbo"}
                    </button>
                  `,
                )}
              </div>
            `
          : nothing}
      </div>
      <div class="care-group">
        ${this._toggleRow(snap, "Auto water change", ents.auto_water_change, "switch.founty_auto_water_change", {
          sub: waterChangeDays !== null ? `Replaces the tray water at least every ${Math.round(waterChangeDays)} days` : "Replaces the tray water on a schedule",
        })}
        ${this._stepperRow(snap, "Change every", ents.water_change_cycle, "number.founty_water_change_cycle", {
          min: 1,
          max: 14,
          unit: "d",
          defaultValue: 3,
        })}
      </div>
      ${this._renderQuietHours(snap, ents, fmt)}
      ${snap.flowMode === "intermittent"
        ? html`
            <div class="care-group">
              <p class="field-label">Intermittent flow rhythm</p>
              ${this._stepperRow(snap, "Water flows for", ents.flow_on, "number.founty_flow_on_time", {
                min: 1,
                max: 60,
                unit: "min",
                defaultValue: 5,
              })}
              ${this._stepperRow(snap, "Then rests for", ents.flow_off, "number.founty_flow_pause_time", {
                min: 1,
                max: 60,
                unit: "min",
                defaultValue: 20,
              })}
            </div>
          `
        : nothing}
      <div class="care-group">
        ${this._toggleRow(snap, "Beeps", ents.beeps, "switch.founty_beeps", { defaultOn: true })}
      </div>
    `;
  }

  private _stringAttr(entityId: string | undefined, attr: string): string | null {
    const v = this._attrOf(entityId, attr);
    return typeof v === "string" && v.trim() ? v.trim().toLowerCase() : null;
  }

  private _onDrawerKeydown = (ev: KeyboardEvent) => {
    if (ev.key === "Escape") {
      ev.stopPropagation();
      this._closeSettings();
      return;
    }
    if (ev.key !== "Tab") return;
    const drawer = this.renderRoot.querySelector<HTMLElement>(".drawer");
    if (!drawer) return;
    const focusables = Array.from(
      drawer.querySelectorAll<HTMLElement>(
        'button:not([disabled]), summary, input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = (this.renderRoot as ShadowRoot).activeElement;
    if (ev.shiftKey && active === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && active === last) {
      ev.preventDefault();
      first.focus();
    }
  };

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("_settingsOpen")) {
      if (this._settingsOpen) {
        this.renderRoot.querySelector<HTMLElement>(".drawer .drawer-close")?.focus();
      } else if (changed.get("_settingsOpen") === true) {
        this.renderRoot.querySelector<HTMLElement>(".gear-button")?.focus();
      }
    }
  }

  private _renderSettingsDrawer(
    snap: FountainSnapshot,
    clean: ReturnType<typeof presentCleanTank>,
    waste: ReturnType<typeof presentWasteTank>,
    tempText: string,
    hasHeater: boolean,
    cameraEntity: string | undefined,
    entryId: string | undefined,
  ) {
    const cubeText =
      snap.cubeDaysLeft !== null ? `${Math.max(0, Math.round(snap.cubeDaysLeft))} days remaining` : "Not tracked";
    const focusNote =
      this._settingsFocus === "clean"
        ? clean.detail
        : this._settingsFocus === "waste"
          ? waste.detail
          : null;
    const ents = this._entities();
    const unit = this._config?.temp_unit ?? "F";
    // The processor-temperature / supply-voltage sensors are disabled by default; the activity
    // sensor (always on) carries copies as attributes. Hide the row when neither has a number.
    const soc = pickNumber(
      this.previewMeta?.socTempC,
      this._tempCOf(ents.soc_temp),
      this._attrNumOf(ents.activity, "processor_temperature_c"),
    );
    const socText = formatOptionalTemp(soc, unit);
    const dcV = pickNumber(this._numOf(ents.dc_voltage), this._attrNumOf(ents.activity, "supply_voltage_v"));
    const firmwareRaw = this._stateOf(ents.firmware) ?? this._stringAttrRaw(ents.activity, "firmware");
    const firmwareText = firmwareRaw
      ? `${this.previewMeta?.stack ?? "KibbleOS"} ${firmwareRaw}`
      : this.previewMeta?.firmware
        ? `${this.previewMeta?.stack ?? "KibbleOS"} ${this.previewMeta.firmware}`
        : null;
    const preview = this._previewMode();
    const targetTempC = this._tempCOf(ents.target_temp) ?? 26;
    const deepCleanStage = snap.deepCleanStage ?? "idle";
    const deepCleanActive = deepCleanStage !== "idle";
    const deepCleanHot = isDeepCleanHot(deepCleanStage);
    const deepCleanCountdown = formatDeepCleanRemaining(snap.deepCleanRemainingS);
    const wasteCapacity = snap.wasteCapacityLiters ?? WASTE_TANK_LITERS;
    const cleanEstimate =
      clean.installed === false
        ? null
        : formatTankEstimate("clean", snap.cleanLiters, CLEAN_TANK_LITERS, snap.cleanTracking);
    const wasteEstimate =
      waste.installed === false
        ? null
        : formatTankEstimate("waste", snap.wasteLiters, wasteCapacity, snap.wasteTracking);
    const waterCal = snap.waterCalibration ?? null;
    const waterCalDetails = waterCal ? waterCalibrationDetails(waterCal, snap.wasteCapacityLiters) : [];
    const noReading = "Not available";
    const actionBtn = (label: string, entityId: string | undefined, fallback: string, disabled: boolean, quiet = false) =>
      this._has(entityId)
        ? html`<button
            type="button"
            class="outline-btn ${quiet ? "quiet" : ""}"
            ?disabled=${disabled}
            @click=${() => this._pressButton(entityId, fallback)}
          >
            ${label}
          </button>`
        : nothing;
    const tankText = (t: typeof clean, est: typeof cleanEstimate, cap: number) =>
      `${t.stateWord} · ${est?.text ?? formatTankVolume(t.fillFraction, cap, t.installed, t.tone)}`;

    return html`
      <div class="drawer-host" @keydown=${this._onDrawerKeydown}>
        <div class="backdrop" @click=${this._closeSettings}></div>
        <div class="drawer" role="dialog" aria-modal="true" aria-label="Fountain settings">
          <header>
            <h2>Settings</h2>
            <button type="button" class="drawer-close" aria-label="Close" @click=${this._closeSettings}>
              ${mdiIcon("close")}
            </button>
          </header>

          <div class="drawer-body">
            ${focusNote ? html`<div class="attention" data-tone="warn">${focusNote}</div>` : nothing}

            <details class="sec" open>
              <summary><h3>Water and tanks</h3></summary>
              <div class="sec-body">
                <div class="stat-list">
                  <div class="stat-row">
                    <span class="stat-k">Clean tank</span>
                    <span class="stat-v">
                      <span>${tankText(clean, cleanEstimate, CLEAN_TANK_LITERS)}</span>
                      ${cleanEstimate?.hint ? html`<span class="stat-sub">${cleanEstimate.hint}</span>` : nothing}
                    </span>
                  </div>
                  <div class="stat-row">
                    <span class="stat-k">Waste tank</span>
                    <span class="stat-v">
                      <span>${tankText(waste, wasteEstimate, wasteCapacity)}</span>
                      ${wasteEstimate?.hint ? html`<span class="stat-sub">${wasteEstimate.hint}</span>` : nothing}
                    </span>
                  </div>
                  <div class="stat-row">
                    <span class="stat-k">Water temperature</span>
                    <span class="stat-v"><span>${tempText === "—" ? noReading : tempText}</span></span>
                  </div>
                  <div class="stat-row">
                    <span class="stat-k">Stainless tray</span>
                    <span class="stat-v"><span>${snap.trayInstalled === null ? noReading : snap.trayInstalled ? "Seated" : "Lifted"}</span></span>
                  </div>
                </div>
                <div class="action-grid">
                  ${actionBtn("Turbo flush", ents.turbo_flush_button, "button.founty_turbo_flush", !snap.online || snap.cleanLevel === "empty" || snap.wasteLevel === "full" || deepCleanActive)}
                  ${actionBtn("Manual tray drain", ents.drain_button, "button.founty_manual_tray_drain", !snap.online || snap.wasteLevel === "full" || deepCleanHot)}
                  ${actionBtn("Refill tray", ents.refill_button, "button.founty_refill_tray", !snap.online || snap.cleanLevel === "empty" || deepCleanActive)}
                </div>
              </div>
            </details>

            <details class="sec" open>
              <summary><h3>Automatic care</h3></summary>
              <div class="sec-body">${this._renderAutomaticCare(snap, ents)}</div>
            </details>

            ${waterCal
              ? html`
                  <details class="sec">
                    <summary><h3>Water level calibration</h3></summary>
                    <div class="sec-body">
                      <p class="hint">
                        ${describeWaterCalibration(waterCal)}.${waterCalDetails.length
                          ? html`<br />${waterCalDetails.join(". ")}.`
                          : nothing}
                      </p>
                      <div class="action-grid">
                        ${actionBtn("Clean tank refilled", ents.clean_tank_refilled_button, "button.founty_clean_tank_refilled", !snap.online)}
                        ${this._has(ents.reset_water_calibration_button)
                          ? html`<button
                              type="button"
                              class="outline-btn quiet"
                              data-armed=${String(this._resetCalibrationArmed)}
                              ?disabled=${!snap.online}
                              @click=${this._resetWaterCalibration}
                            >
                              ${this._resetCalibrationArmed ? "Tap again to forget what it learned" : "Reset calibration"}
                            </button>`
                          : nothing}
                      </div>
                      <p class="hint">Tap "Clean tank refilled" after topping the tank up to the MAX line through the lid.</p>
                    </div>
                  </details>
                `
              : nothing}

            <details class="sec" open>
              <summary><h3>Deep clean</h3></summary>
              <div class="sec-body">
                <button
                  type="button"
                  class="deep-clean-row"
                  data-active=${String(deepCleanActive)}
                  @click=${this._openDeepCleanWizard}
                >
                  <span class="deep-clean-row-copy">
                    <span class="deep-clean-row-title">Boiling water deep clean</span>
                    <span class="deep-clean-row-sub">
                      ${deepCleanActive
                        ? deepCleanCountdown
                          ? `${deepCleanStageLabel(deepCleanStage)} — ${deepCleanCountdown}`
                          : deepCleanStageLabel(deepCleanStage)
                        : "Guided 5-min sanitize with automatic cool-down"}
                    </span>
                  </span>
                  <span class="deep-clean-row-chevron" aria-hidden="true">${mdiIcon("chevronRight")}</span>
                </button>
              </div>
            </details>

            <details class="sec">
              <summary><h3>Maintenance and safety</h3></summary>
              <div class="sec-body">
                <button
                  type="button"
                  class="toggle-row"
                  role="switch"
                  aria-checked=${String(hasHeater)}
                  @click=${() => this._toggleHeaterModule(hasHeater)}
                >
                  <span class="toggle-copy"><span class="toggle-label">Heater module installed</span></span>
                  <span class="toggle-pill ${hasHeater ? "on" : ""}"><span class="toggle-knob"></span></span>
                </button>
                ${hasHeater && this._has(ents.target_temp)
                  ? html`
                      <div class="stepper-row">
                        <span class="stepper-label">Target water temp</span>
                        <div class="stepper-ctrl">
                          <button type="button" class="step-btn" aria-label="Decrease target temperature"
                            ?disabled=${!snap.online || targetTempC <= 18}
                            @click=${() => this._setNumber(ents.target_temp, "number.founty_target_temperature", Math.max(18, targetTempC - 1))}>−</button>
                          <span class="step-val">${formatWaterTemp(targetTempC, unit)}</span>
                          <button type="button" class="step-btn" aria-label="Increase target temperature"
                            ?disabled=${!snap.online || targetTempC >= 34}
                            @click=${() => this._setNumber(ents.target_temp, "number.founty_target_temperature", Math.min(34, targetTempC + 1))}>+</button>
                        </div>
                      </div>
                    `
                  : nothing}
                ${this._toggleRow(snap, "Child lock", ents.child_lock, "switch.founty_child_lock", { defaultOn: snap.childLock })}
                <p class="hint">Fountain Cube C: ${cubeText}</p>
                <div class="action-grid">
                  ${actionBtn("Reset Fountain Cube C", ents.reset_cube_button, "button.founty_reset_fountain_cube_c", !snap.online, true)}
                  ${actionBtn("Reset FlowLift valve", ents.reset_lift_button, "button.founty_reset_flowlift_valve", !snap.online, true)}
                  ${actionBtn("Reset circulation pump", ents.reset_pump_button, "button.founty_reset_circulation_pump", !snap.online, true)}
                </div>
              </div>
            </details>

            <details class="sec">
              <summary><h3>Camera and lights</h3></summary>
              <div class="sec-body">
                ${cameraEntity && entryId
                  ? html`<button type="button" class="outline-btn" @click=${() => { this._detectionAreasOpen = true; }}>Detection areas</button>`
                  : nothing}
                ${this._toggleRow(snap, "Night vision", ents.night_vision, "switch.founty_night_vision", { defaultOn: this.previewMeta?.nightVision === "night" })}
                ${this._toggleRow(snap, "Video timestamp", ents.time_display, "switch.founty_video_timestamp_overlay")}
                ${this._renderTankLightRow(snap, "Clean tank red light", ents.clean_tank_light, "light.founty_clean_tank_red_light")}
                ${this._renderTankLightRow(snap, "Waste tank red light", ents.waste_tank_light, "light.founty_waste_tank_red_light")}
                ${this._toggleRow(snap, "Status lights", ents.status_leds, "switch.founty_status_led_schedule", { defaultOn: true })}
                ${this._toggleRow(snap, "Drinking detection", ents.drink_detection, "switch.founty_drinking_detection", { defaultOn: true })}
                ${this._toggleRow(snap, "Microphone", ents.microphone, "switch.founty_microphone", { defaultOn: true })}
              </div>
            </details>

            <details class="sec">
              <summary><h3>Device</h3></summary>
              <div class="sec-body">
                ${this._toggleRow(snap, "Petkit cloud", ents.cloud_switch, "switch.founty_petkit_cloud")}
                <div class="stat-list">
                  ${firmwareText || preview
                    ? html`<div class="stat-row"><span class="stat-k">Firmware</span><span class="stat-v"><span>${firmwareText ?? noReading}</span></span></div>`
                    : nothing}
                  ${socText
                    ? html`<div class="stat-row"><span class="stat-k">Processor temperature</span><span class="stat-v"><span>${socText}</span></span></div>`
                    : nothing}
                  ${dcV !== null
                    ? html`<div class="stat-row"><span class="stat-k">Supply voltage</span><span class="stat-v"><span>${dcV.toFixed(2)} V</span></span></div>`
                    : nothing}
                </div>
                ${this._config?.device_id
                  ? html`<button type="button" class="device-link" @click=${this._openDevicePage}>
                      Open device page ${mdiIcon("openInNew")}
                    </button>`
                  : nothing}
              </div>
            </details>
          </div>
        </div>
      </div>
    `;
  }

  private _stringAttrRaw(entityId: string | undefined, attr: string): string | null {
    const v = this._attrOf(entityId, attr);
    return typeof v === "string" && v.trim() ? v.trim() : null;
  }

  private _renderTankLightRow(snap: FountainSnapshot, label: string, entityId: string | undefined, fallback: string) {
    if (!this._has(entityId)) return nothing;
    const mode = this._tankLightMode(entityId);
    return html`
      <div class="stepper-row">
        <span class="stepper-label">${label}</span>
        <select
          class="effect-select"
          aria-label=${`${label} effect`}
          ?disabled=${!snap.online}
          .value=${mode}
          @change=${(e: Event) => this._setTankLightMode(entityId, fallback, (e.target as HTMLSelectElement).value)}
        >
          ${this._tankLightEffects(entityId).map((opt) => html`<option value=${opt} ?selected=${opt === mode}>${opt}</option>`)}
        </select>
      </div>
    `;
  }

  private _renderDeepCleanModal() {
    return html`
      <div class="wizard-host">
        <div class="backdrop" @click=${this._closeDeepCleanWizard}></div>
        <div class="wizard-sheet" role="dialog" aria-modal="true" aria-label="Boiling water deep clean">
          <header>
            <h2>Boiling water deep clean</h2>
            <button
              type="button"
              class="drawer-close"
              aria-label="Close"
              @click=${this._closeDeepCleanWizard}
            >
              ${mdiIcon("close")}
            </button>
          </header>
          <div class="wizard-body">
            <kibble-deep-clean-card
              .hass=${this.hass}
              .deviceId=${this._config?.device_id}
              .tempUnit=${this._config?.temp_unit ?? "F"}
              .embedded=${true}
              .previewSnapshot=${this.previewSnapshot}
            ></kibble-deep-clean-card>
          </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("kibble-fountain-card")) {
  customElements.define("kibble-fountain-card", KibbleFountainCard);
}

const customCards = ((window as unknown as { customCards?: Array<Record<string, unknown>> }).customCards ??= []);
if (!customCards.some((c) => c.type === "kibble-fountain-card")) {
  customCards.push({
    type: "kibble-fountain-card",
    name: "Kibble Fountain",
    description: "Live camera, Eversweet Ultra dual tanks, flow selector, and hold-to-flush control matching Kibble Feeder",
    preview: true,
  });
}
