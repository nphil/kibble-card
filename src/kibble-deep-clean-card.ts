/** Kibble Boiling Water Deep Clean Wizard Card (`custom:kibble-deep-clean-card`).
 *
 * Guided 5-step wizard for the PETKIT Eversweet Ultra AI (W7H) boiling-water deep clean
 * (official manual pp. 16–17):
 *  1. Prepare   — pre-flight hardware checks & burn/tray safety callout
 *  2. Drain     — drains tray & lowers FlowLift valve automatically
 *  3. Pour      — vector diagram of pouring boiling water into the stainless tray to MAX
 *  4. Sanitize  — 5:00 circular SVG countdown with live temp & drain-lock shield
 *  5. Cool & rinse — 10:00 cool-down countdown followed by one-tap fresh-water flush
 *
 * Designed to work identically standalone on a Lovelace dashboard (stock HA light/dark or
 * custom themes) and embedded (`embedded: true`) inside a Bubble Card pop-up or the
 * `kibble-fountain-card` settings modal, with zero horizontal overflow down to 360px phones.
 */

import { LitElement, css, html, nothing, svg } from "lit";
import type { HomeAssistant, KibbleDeepCleanCardConfig } from "./types";
import {
  isDeepCleanHot,
  parseCleanLevel,
  parseDeepCleanStage,
  parseWasteLevel,
  type DeepCleanStage,
  type FountainSnapshot,
} from "./lib/fountain-status";
import {
  DEEP_CLEAN_CIRCULATE_TOTAL_S,
  DEEP_CLEAN_COOLING_TOTAL_S,
  DEEP_CLEAN_START_MAX_TEMP_C,
  DEEP_CLEAN_STEPS,
  canStartDeepClean,
  deepCleanProgressRing,
  deepCleanStepIndex,
  findFountainDeviceId,
  formatTempFOrC,
} from "./lib/deep-clean-wizard";
import { resolveFountainEntities, type FountainEntities } from "./lib/resolve-entities";

const DIAL_RADIUS = 64;

export class KibbleDeepCleanCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    deviceId: { type: String },
    tempUnit: { type: String },
    embedded: { type: Boolean, reflect: true },
    previewSnapshot: { attribute: false },
    previewFinishReady: { type: Boolean },
    _config: { state: true },
    _displayRemainingS: { state: true },
    _finishReady: { state: true },
    _confirmStopArmed: { state: true },
    _busyAction: { state: true },
  };

  declare hass: HomeAssistant | undefined;
  /** Optional direct property overrides when hosted inside a parent card modal/drawer. */
  declare deviceId: string | undefined;
  declare tempUnit: "F" | "C" | undefined;
  declare embedded: boolean;
  /** Optional preview overrides for the visual harness or demos. */
  declare previewSnapshot: Partial<FountainSnapshot> | undefined;
  declare previewFinishReady: boolean;

  declare private _config: KibbleDeepCleanCardConfig | undefined;
  declare private _displayRemainingS: number | null;
  declare private _finishReady: boolean;
  declare private _confirmStopArmed: boolean;
  declare private _busyAction: string | null;

  private _entities: FountainEntities | null = null;
  private _resolvedHassEntities: HomeAssistant["entities"] | undefined;
  private _resolvedDeviceId: string | null | undefined;
  private _seenCooling = false;
  private _lastStage: DeepCleanStage = "idle";
  private _lastHaRemainingS: number | null = null;
  private _tickTimer: ReturnType<typeof setInterval> | null = null;
  private _stopConfirmTimer: ReturnType<typeof setTimeout> | null = null;
  private _busyTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    super();
    this.embedded = false;
    this.previewFinishReady = false;
    this._displayRemainingS = null;
    this._finishReady = false;
    this._confirmStopArmed = false;
    this._busyAction = null;
  }

  setConfig(config: KibbleDeepCleanCardConfig): void {
    this._config = { ...config };
    if (config.embedded !== undefined) {
      this.embedded = Boolean(config.embedded);
    }
  }

  getCardSize(): number {
    return 5;
  }

  static getStubConfig(hass?: HomeAssistant): KibbleDeepCleanCardConfig {
    const deviceId = findFountainDeviceId(hass?.entities);
    return {
      type: "custom:kibble-deep-clean-card",
      ...(deviceId ? { device_id: deviceId } : {}),
      temp_unit: "F",
    };
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (this._lastStage === "circulating" || this._lastStage === "cooling") {
      this._ensureTicker();
    }
  }

  disconnectedCallback(): void {
    this._stopTicker();
    this._clearStopConfirmTimer();
    this._clearBusyTimer();
    super.disconnectedCallback();
  }

  protected willUpdate(): void {
    this._syncEntities();
    const { stage, haRemainingS } = this._readLiveStageAndRemaining();

    if (stage !== this._lastStage) {
      this._confirmStopArmed = false;
      this._clearStopConfirmTimer();
      this._busyAction = null;
      this._clearBusyTimer();
    }

    // Latch `finishReady` when cooling finishes cleanly and transitions back to idle.
    if (stage === "cooling") {
      this._seenCooling = true;
      this._finishReady = false;
    } else if (stage === "idle") {
      if (this._seenCooling) {
        this._finishReady = true;
        this._seenCooling = false;
      }
    } else {
      this._finishReady = false;
      if (stage !== "circulating") {
        this._seenCooling = false;
      }
    }

    if (stage === "circulating" || stage === "cooling") {
      const defaultTotal =
        stage === "circulating" ? DEEP_CLEAN_CIRCULATE_TOTAL_S : DEEP_CLEAN_COOLING_TOTAL_S;
      if (stage !== this._lastStage || haRemainingS !== this._lastHaRemainingS) {
        this._lastHaRemainingS = haRemainingS;
        this._displayRemainingS = haRemainingS ?? defaultTotal;
      }
      this._ensureTicker();
    } else {
      this._stopTicker();
      this._lastHaRemainingS = null;
      this._displayRemainingS = null;
    }

    this._lastStage = stage;
  }

  private _effectiveDeviceId(): string | null {
    const explicit = this.deviceId?.trim() || this._config?.device_id?.trim();
    if (explicit) return explicit;
    return findFountainDeviceId(this.hass?.entities);
  }

  private _effectiveTempUnit(): "F" | "C" {
    return this.tempUnit ?? this._config?.temp_unit ?? "F";
  }

  private _isEmbedded(): boolean {
    return Boolean(this.embedded || this._config?.embedded);
  }

  private _syncEntities(): void {
    if (!this.hass?.entities) {
      this._entities = null;
      return;
    }
    const devId = this._effectiveDeviceId();
    if (
      this.hass.entities !== this._resolvedHassEntities ||
      devId !== this._resolvedDeviceId
    ) {
      this._resolvedHassEntities = this.hass.entities;
      this._resolvedDeviceId = devId;
      this._entities = devId ? resolveFountainEntities(this.hass.entities, devId) : null;
    }
  }

  private _stateOf(entityId: string | undefined): string | undefined {
    if (!entityId || !this.hass) return undefined;
    const raw = this.hass.states[entityId]?.state;
    if (raw === "unavailable" || raw === "unknown") return undefined;
    return raw;
  }

  private _boolOf(entityId: string | undefined): boolean | null {
    const raw = this._stateOf(entityId);
    if (raw === undefined) return null;
    return raw === "on" || raw === "true";
  }

  private _numOf(entityId: string | undefined): number | null {
    const raw = this._stateOf(entityId);
    if (raw === undefined) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  }

  private _tempCOf(entityId: string | undefined): number | null {
    const n = this._numOf(entityId);
    if (n === null || !entityId || !this.hass) return n;
    const unit = String(this.hass.states[entityId]?.attributes?.unit_of_measurement ?? "");
    if (unit.includes("F")) return ((n - 32) * 5) / 9;
    return n;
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

  private _readLiveStageAndRemaining(): { stage: DeepCleanStage; haRemainingS: number | null } {
    if (this.previewSnapshot) {
      return {
        stage: parseDeepCleanStage(this.previewSnapshot.deepCleanStage),
        haRemainingS: this.previewSnapshot.deepCleanRemainingS ?? null,
      };
    }
    const actId = this._entities?.activity;
    const attrs = actId && this.hass ? this.hass.states[actId]?.attributes : undefined;
    return {
      stage: parseDeepCleanStage(attrs?.deep_clean_stage),
      haRemainingS: this._attrNumOf(actId, "deep_clean_remaining_s"),
    };
  }

  private _snapshot(): {
    found: boolean;
    online: boolean;
    trayInstalled: boolean | null;
    wasteTankInstalled: boolean | null;
    wasteLevel: FountainSnapshot["wasteLevel"];
    cleanTankInstalled: boolean | null;
    cleanLevel: FountainSnapshot["cleanLevel"];
    waterTempC: number | null;
    stage: DeepCleanStage;
    remainingS: number | null;
  } {
    if (this.previewSnapshot) {
      const stage = parseDeepCleanStage(this.previewSnapshot.deepCleanStage);
      return {
        found: true,
        online: this.previewSnapshot.online ?? true,
        trayInstalled: this.previewSnapshot.trayInstalled ?? true,
        wasteTankInstalled: this.previewSnapshot.wasteTankInstalled ?? true,
        wasteLevel: this.previewSnapshot.wasteLevel ?? "empty",
        cleanTankInstalled: this.previewSnapshot.cleanTankInstalled ?? true,
        cleanLevel: this.previewSnapshot.cleanLevel ?? "full",
        waterTempC: this.previewSnapshot.waterTempC ?? 22,
        stage,
        remainingS: this._displayRemainingS ?? this.previewSnapshot.deepCleanRemainingS ?? null,
      };
    }

    const e = this._entities;
    if (!e) {
      return {
        found: false,
        online: false,
        trayInstalled: null,
        wasteTankInstalled: null,
        wasteLevel: "unknown",
        cleanTankInstalled: null,
        cleanLevel: "unknown",
        waterTempC: null,
        stage: "idle",
        remainingS: null,
      };
    }

    const rawActivity = e.activity && this.hass ? this.hass.states[e.activity]?.state : undefined;
    const online = rawActivity !== "offline" && rawActivity !== "unavailable";
    const { stage, haRemainingS } = this._readLiveStageAndRemaining();

    return {
      found: true,
      online,
      trayInstalled: this._boolOf(e.trayInstalled),
      wasteTankInstalled: this._boolOf(e.wasteInstalled),
      wasteLevel: parseWasteLevel(this._stateOf(e.wasteLevel)),
      cleanTankInstalled: this._boolOf(e.cleanInstalled),
      cleanLevel: parseCleanLevel(this._stateOf(e.cleanLevel)),
      waterTempC: this._tempCOf(e.waterTemp),
      stage,
      remainingS: this._displayRemainingS ?? haRemainingS,
    };
  }

  private _ensureTicker(): void {
    if (this._tickTimer !== null) return;
    this._tickTimer = setInterval(() => {
      if (this._displayRemainingS !== null && this._displayRemainingS > 0) {
        this._displayRemainingS = Math.max(0, this._displayRemainingS - 1);
      }
    }, 1000);
  }

  private _stopTicker(): void {
    if (this._tickTimer !== null) {
      clearInterval(this._tickTimer);
      this._tickTimer = null;
    }
  }

  private _clearStopConfirmTimer(): void {
    if (this._stopConfirmTimer !== null) {
      clearTimeout(this._stopConfirmTimer);
      this._stopConfirmTimer = null;
    }
  }

  private _clearBusyTimer(): void {
    if (this._busyTimer !== null) {
      clearTimeout(this._busyTimer);
      this._busyTimer = null;
    }
  }

  private _pressButton(actionKey: string, entityId: string | undefined, fallback: string): void {
    const targetEntity = entityId ?? fallback;
    this._busyAction = actionKey;
    this._clearBusyTimer();
    this._busyTimer = setTimeout(() => {
      this._busyAction = null;
      this._busyTimer = null;
    }, 1200);

    this.dispatchEvent(
      new CustomEvent("deep-clean-action", {
        detail: { action: actionKey, entity_id: targetEntity },
        bubbles: true,
        composed: true,
      }),
    );

    if (this.hass) {
      void this.hass.callService("button", "press", { entity_id: targetEntity });
    }
  }

  private _onStart = (): void => {
    this._finishReady = false;
    this._pressButton(
      "start",
      this._entities?.deepCleanStart,
      "button.founty_start_boiling_water_deep_clean",
    );
  };

  private _onConfirmAdded = (): void => {
    this._pressButton(
      "confirm",
      this._entities?.deepCleanConfirm,
      "button.founty_confirm_boiling_water_added",
    );
  };

  private _onStopImmediate = (): void => {
    this._confirmStopArmed = false;
    this._clearStopConfirmTimer();
    this._seenCooling = false;
    this._pressButton("stop", this._entities?.deepCleanStop, "button.founty_stop_deep_clean");
  };

  private _onStopWithHotGuard = (isHot: boolean): void => {
    if (!isHot) {
      this._onStopImmediate();
      return;
    }
    if (!this._confirmStopArmed) {
      this._confirmStopArmed = true;
      this._clearStopConfirmTimer();
      this._stopConfirmTimer = setTimeout(() => {
        this._confirmStopArmed = false;
        this._stopConfirmTimer = null;
      }, 6500);
      return;
    }
    this._onStopImmediate();
  };

  private _onCancelStopArm = (): void => {
    this._confirmStopArmed = false;
    this._clearStopConfirmTimer();
  };

  private _onFlushAfterFinish = (): void => {
    this._pressButton("flush", this._entities?.flushButton, "button.founty_flush_tray");
    this._finishReady = false;
  };

  private _onDoneFinish = (): void => {
    this._finishReady = false;
  };

  static styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      overflow-x: hidden;
      --dc-hydro: #0284c7;
      --dc-hydro-bright: #38bdf8;
      --dc-teal: #0d9488;
      --dc-warm: #ea580c;
      --dc-amber: #f59e0b;
      --dc-hot: #dc2626;
      --dc-ok: #16a34a;
      --dc-surface: color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
      --dc-surface-strong: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      --dc-border: color-mix(in srgb, var(--primary-text-color) 11%, transparent);
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    ha-card {
      display: block;
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .embedded-root {
      display: block;
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .shell {
      container-type: inline-size;
      width: 100%;
      max-width: 100%;
      overflow-x: hidden;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .embedded-root .shell {
      padding: 4px 0 2px;
    }

    @container (min-width: 480px) {
      .shell {
        padding: 20px;
        gap: 16px;
      }
      .embedded-root .shell {
        padding: 4px 2px 4px;
      }
    }

    /* Card header (standalone only) */
    .head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-width: 0;
    }

    .head-text {
      min-width: 0;
    }

    .title {
      margin: 0;
      font-size: 17px;
      font-weight: 600;
      line-height: 1.25;
      color: var(--primary-text-color);
    }

    .subtitle {
      margin: 2px 0 0;
      font-size: 13px;
      line-height: 1.35;
      color: var(--secondary-text-color);
    }

    /* 5-step horizontal stepper */
    .stepper {
      position: relative;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 2px;
      width: 100%;
      min-width: 0;
      padding: 4px 0 2px;
    }

    .stepper-track {
      position: absolute;
      top: 16px;
      left: 10%;
      right: 10%;
      height: 2px;
      background: var(--dc-border);
      border-radius: 2px;
      pointer-events: none;
    }

    .stepper-track-fill {
      height: 100%;
      border-radius: 2px;
      background: var(--dc-hydro);
      transition: width 220ms ease, background-color 220ms ease;
    }

    .stepper[data-tone="warm"] .stepper-track-fill {
      background: var(--dc-warm);
    }

    .stepper[data-tone="ok"] .stepper-track-fill {
      background: var(--dc-ok);
    }

    .step {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      min-width: 0;
    }

    .step-dot {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      background: var(--ha-card-background, var(--card-background-color, #1c1c1e));
      border: 1.5px solid var(--dc-border);
      color: var(--secondary-text-color);
      transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
    }

    .step[data-state="done"] .step-dot {
      background: var(--dc-hydro);
      border-color: var(--dc-hydro);
      color: #fff;
    }

    .stepper[data-tone="warm"] .step[data-state="done"] .step-dot {
      background: var(--dc-warm);
      border-color: var(--dc-warm);
    }

    .stepper[data-tone="ok"] .step[data-state="done"] .step-dot {
      background: var(--dc-ok);
      border-color: var(--dc-ok);
    }

    .step[data-state="active"] .step-dot {
      background: var(--dc-hydro);
      border-color: var(--dc-hydro);
      color: #fff;
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--dc-hydro) 24%, transparent);
    }

    .stepper[data-tone="warm"] .step[data-state="active"] .step-dot {
      background: var(--dc-warm);
      border-color: var(--dc-warm);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--dc-warm) 26%, transparent);
    }

    .step-label {
      font-size: 11px;
      font-weight: 500;
      line-height: 1.2;
      color: var(--secondary-text-color);
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .step[data-state="active"] .step-label {
      color: var(--primary-text-color);
      font-weight: 600;
    }

    .step[data-state="done"] .step-label {
      color: var(--primary-text-color);
    }

    @container (min-width: 440px) {
      .step-dot {
        width: 26px;
        height: 26px;
        font-size: 12px;
      }
      .stepper-track {
        top: 17px;
      }
      .step-label {
        font-size: 12px;
      }
    }

    /* Live telemetry strip: 2 compact pills */
    .telemetry {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      width: 100%;
      min-width: 0;
    }

    .tele-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      min-width: 0;
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      transition: background-color 180ms ease, border-color 180ms ease;
    }

    .tele-pill[data-tone="hot"] {
      background: color-mix(in srgb, var(--dc-warm) 13%, transparent);
      border-color: color-mix(in srgb, var(--dc-warm) 36%, transparent);
    }

    .tele-pill[data-tone="alert"] {
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 12%, transparent);
      border-color: color-mix(in srgb, var(--error-color, var(--dc-hot)) 34%, transparent);
    }

    .tele-pill[data-tone="ok"] {
      background: color-mix(in srgb, var(--dc-ok) 10%, transparent);
      border-color: color-mix(in srgb, var(--dc-ok) 26%, transparent);
    }

    .tele-icon {
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
    }

    .tele-pill[data-tone="hot"] .tele-icon {
      color: var(--dc-warm);
    }

    .tele-pill[data-tone="alert"] .tele-icon {
      color: var(--error-color, var(--dc-hot));
    }

    .tele-pill[data-tone="ok"] .tele-icon {
      color: var(--dc-ok);
    }

    .tele-copy {
      display: flex;
      flex-direction: column;
      min-width: 0;
      gap: 1px;
    }

    .tele-k {
      font-size: 11px;
      line-height: 1.2;
      color: var(--secondary-text-color);
    }

    .tele-v {
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.25;
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    .tele-pill[data-tone="hot"] .tele-v {
      color: color-mix(in srgb, var(--dc-warm) 78%, var(--primary-text-color));
    }

    /* Stage body */
    .stage-body {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      width: 100%;
      min-width: 0;
    }

    .visual-box {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px 0 2px;
      min-width: 0;
    }

    .visual-svg {
      display: block;
      width: 100%;
      height: auto;
    }

    .visual-svg.tray {
      max-width: 230px;
    }

    .visual-svg.pour {
      max-width: 268px;
    }

    .stage-headline {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      line-height: 1.35;
      text-align: center;
      color: var(--primary-text-color);
      max-width: 38ch;
    }

    .stage-subtext {
      margin: -6px 0 0;
      font-size: 13.5px;
      line-height: 1.45;
      text-align: center;
      color: var(--secondary-text-color);
      max-width: 44ch;
    }

    /* Callouts */
    .callout {
      width: 100%;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 11px 12px;
      border-radius: 10px;
      font-size: 13px;
      line-height: 1.45;
      color: var(--primary-text-color);
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      min-width: 0;
    }

    .callout[data-tone="warm"] {
      background: color-mix(in srgb, var(--dc-amber) 12%, transparent);
      border-color: color-mix(in srgb, var(--dc-warm) 32%, transparent);
    }

    .callout[data-tone="danger"] {
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 12%, transparent);
      border-color: color-mix(in srgb, var(--error-color, var(--dc-hot)) 36%, transparent);
    }

    .callout[data-tone="cool"] {
      background: color-mix(in srgb, var(--dc-hydro) 10%, transparent);
      border-color: color-mix(in srgb, var(--dc-hydro) 28%, transparent);
    }

    .callout-icon {
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      margin-top: 1px;
      color: var(--dc-warm);
    }

    .callout[data-tone="danger"] .callout-icon {
      color: var(--error-color, var(--dc-hot));
    }

    .callout[data-tone="cool"] .callout-icon {
      color: var(--dc-hydro);
    }

    .callout-copy {
      flex: 1 1 auto;
      min-width: 0;
    }

    .callout-copy p {
      margin: 0;
    }

    .callout-copy p + p {
      margin-top: 4px;
      font-size: 12.5px;
      color: var(--secondary-text-color);
    }

    /* Pre-flight check pills */
    .checks {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 6px;
      min-width: 0;
    }

    .check-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.2;
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      color: var(--primary-text-color);
      max-width: 100%;
    }

    .check-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex: 0 0 auto;
      background: var(--dc-ok);
    }

    .check-pill[data-state="warn"] {
      border-color: color-mix(in srgb, var(--dc-warm) 35%, transparent);
      background: color-mix(in srgb, var(--dc-warm) 10%, transparent);
    }

    .check-pill[data-state="warn"] .check-dot {
      background: var(--dc-warm);
    }

    .check-pill[data-state="fail"] {
      border-color: color-mix(in srgb, var(--error-color, var(--dc-hot)) 38%, transparent);
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 11%, transparent);
    }

    .check-pill[data-state="fail"] .check-dot {
      background: var(--error-color, var(--dc-hot));
    }

    .check-pill[data-state="unknown"] .check-dot {
      background: var(--secondary-text-color);
    }

    /* Circular SVG countdown dial (152px) */
    .dial-wrap {
      position: relative;
      width: 152px;
      height: 152px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .dial-svg {
      width: 152px;
      height: 152px;
      transform: rotate(-90deg);
      display: block;
    }

    .dial-track {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-text-color) 11%, transparent);
      stroke-width: 10;
    }

    .dial-arc {
      fill: none;
      stroke-width: 10;
      stroke-linecap: round;
      transition: stroke-dashoffset 0.75s linear;
    }

    .dial-center {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      text-align: center;
      pointer-events: none;
    }

    .dial-clock {
      font-size: 32px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
    }

    .dial-total {
      font-size: 12px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }

    /* Draining spinner */
    .spinner-wrap {
      position: relative;
      width: 124px;
      height: 124px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .spinner-svg {
      width: 124px;
      height: 124px;
      display: block;
    }

    .spinner-center {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--dc-hydro);
    }

    @keyframes dc-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes dc-steam {
      0%,
      100% {
        opacity: 0.45;
        transform: translateY(0);
      }
      50% {
        opacity: 0.9;
        transform: translateY(-4px);
      }
    }

    @keyframes dc-pour-flow {
      to {
        stroke-dashoffset: -18;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .spin-ring {
        transform-origin: 62px 62px;
        animation: dc-spin 1.4s linear infinite;
      }
      .steam-line {
        animation: dc-steam 2.6s ease-in-out infinite;
      }
      .steam-line.s2 {
        animation-delay: 0.6s;
      }
      .steam-line.s3 {
        animation-delay: 1.2s;
      }
      .pour-stream {
        animation: dc-pour-flow 0.9s linear infinite;
      }
    }

    /* Live temp badge under dial */
    .temp-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      color: var(--primary-text-color);
    }

    .temp-badge[data-hot="true"] {
      background: color-mix(in srgb, var(--dc-warm) 15%, transparent);
      border-color: color-mix(in srgb, var(--dc-warm) 38%, transparent);
      color: color-mix(in srgb, var(--dc-warm) 80%, var(--primary-text-color));
    }

    /* Finish badge */
    .finish-badge {
      width: 78px;
      height: 78px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--dc-ok) 15%, transparent);
      border: 2px solid color-mix(in srgb, var(--dc-ok) 45%, transparent);
      color: var(--dc-ok);
    }

    /* Buttons */
    .actions {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }

    .btn {
      appearance: none;
      width: 100%;
      min-height: 46px;
      padding: 11px 16px;
      border-radius: 10px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.3;
      text-align: center;
      cursor: pointer;
      transition: opacity 150ms ease, background-color 150ms ease, border-color 150ms ease;
    }

    .btn:focus-visible {
      outline: 2px solid var(--dc-hydro);
      outline-offset: 2px;
    }

    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .btn-primary {
      border: none;
      background: var(--dc-hydro);
      color: #ffffff;
    }

    .btn-primary:hover:not(:disabled) {
      opacity: 0.92;
    }

    .btn-warm {
      border: none;
      background: var(--dc-warm);
      color: #ffffff;
    }

    .btn-warm:hover:not(:disabled) {
      opacity: 0.92;
    }

    .btn-outline {
      border: 1.5px solid var(--dc-border);
      background: transparent;
      color: var(--primary-text-color);
    }

    .btn-outline:hover:not(:disabled) {
      background: var(--dc-surface-strong);
    }

    .btn-danger {
      border: 1.5px solid color-mix(in srgb, var(--error-color, var(--dc-hot)) 55%, transparent);
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 14%, transparent);
      color: var(--error-color, var(--dc-hot));
    }

    .btn-danger:hover:not(:disabled) {
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 22%, transparent);
    }

    .btn-quiet {
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      min-height: 40px;
      padding: 8px 12px;
      font-weight: 500;
    }

    .btn-quiet:hover:not(:disabled) {
      color: var(--primary-text-color);
      background: var(--dc-surface);
    }

    .gate-note {
      margin: 0;
      font-size: 12.5px;
      line-height: 1.35;
      text-align: center;
      color: var(--error-color, var(--dc-hot));
    }

    .stop-confirm-box {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 10%, transparent);
      border: 1px solid color-mix(in srgb, var(--error-color, var(--dc-hot)) 34%, transparent);
    }

    .stop-confirm-text {
      margin: 0;
      font-size: 13px;
      line-height: 1.4;
      color: var(--primary-text-color);
    }

    .empty-box {
      padding: 20px 12px;
      text-align: center;
      font-size: 14px;
      line-height: 1.45;
      color: var(--secondary-text-color);
    }
  `;

  render() {
    const embedded = this._isEmbedded();
    const content = this._renderBody(embedded);
    if (embedded) {
      return html`<div class="embedded-root">${content}</div>`;
    }
    return html`<ha-card>${content}</ha-card>`;
  }

  private _renderBody(embedded: boolean) {
    if (!this.hass && !this.previewSnapshot) {
      return html`
        <div class="shell">
          <div class="empty-box">Waiting for Home Assistant…</div>
        </div>
      `;
    }

    const snap = this._snapshot();
    if (!snap.found) {
      return html`
        <div class="shell">
          ${!embedded
            ? html`
                <div class="head">
                  <div class="head-text">
                    <h2 class="title">Boiling water deep clean</h2>
                  </div>
                </div>
              `
            : nothing}
          <div class="empty-box">No Kibble fountain found. Add your fountain device in Kibble first.</div>
        </div>
      `;
    }

    const finishReady = this.previewFinishReady || (this._finishReady && snap.stage === "idle");
    const stepIdx = deepCleanStepIndex(snap.stage, finishReady);
    const tempInfo = formatTempFOrC(snap.waterTempC, this._effectiveTempUnit());
    const hotLocked = isDeepCleanHot(snap.stage) || tempInfo.isHot;

    const stepperTone = finishReady
      ? "ok"
      : snap.stage === "add_water" || snap.stage === "circulating"
        ? "warm"
        : "cool";

    const progressWidthPct = finishReady ? 100 : (stepIdx / (DEEP_CLEAN_STEPS.length - 1)) * 100;

    const wasteStatus = hotLocked
      ? { tone: "hot" as const, text: "Drain locked — hot water" }
      : snap.wasteTankInstalled === false
        ? { tone: "alert" as const, text: "Waste tank removed" }
        : snap.wasteLevel === "full"
          ? { tone: "alert" as const, text: "Waste tank full" }
          : { tone: "ok" as const, text: "Waste tank ready" };

    const subtitle = finishReady
      ? "Cooled and ready for fresh water"
      : snap.stage === "draining"
        ? "Lowering FlowLift and draining tray"
        : snap.stage === "add_water"
          ? "Pour boiling water into the metal tray"
          : snap.stage === "circulating"
            ? "5-minute hot water sanitization"
            : snap.stage === "cooling"
              ? "10-minute automatic safe cool-down"
              : "5-minute hot water sanitize with safe cool-down";

    return html`
      <div class="shell">
        ${!embedded
          ? html`
              <div class="head">
                <div class="head-text">
                  <h2 class="title">Boiling water deep clean</h2>
                  <p class="subtitle">${subtitle}</p>
                </div>
              </div>
            `
          : nothing}

        <!-- 5-step horizontal stepper -->
        <div
          class="stepper"
          data-tone=${stepperTone}
          role="list"
          aria-label="Deep clean progress"
        >
          <div class="stepper-track" aria-hidden="true">
            <div class="stepper-track-fill" style="width:${progressWidthPct}%"></div>
          </div>
          ${DEEP_CLEAN_STEPS.map((step, i) => {
            const state = finishReady || i < stepIdx ? "done" : i === stepIdx ? "active" : "todo";
            return html`
              <div
                class="step"
                data-state=${state}
                role="listitem"
                aria-current=${state === "active" ? "step" : nothing}
              >
                <span class="step-dot" aria-hidden="true">
                  ${state === "done"
                    ? svg`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`
                    : i + 1}
                </span>
                <span class="step-label" title=${step.title}>${step.shortLabel}</span>
              </div>
            `;
          })}
        </div>

        <!-- Compact 2-pill live telemetry strip -->
        <div class="telemetry">
          <div class="tele-pill" data-tone=${tempInfo.isHot ? "hot" : "neutral"}>
            <span class="tele-icon" aria-hidden="true">
              ${svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0Z"/><path d="M12 17.5v-5"/></svg>`}
            </span>
            <span class="tele-copy">
              <span class="tele-k">Water temp</span>
              <span class="tele-v">${tempInfo.text}${tempInfo.isHot ? " · Hot" : ""}</span>
            </span>
          </div>

          <div class="tele-pill" data-tone=${wasteStatus.tone}>
            <span class="tele-icon" aria-hidden="true">
              ${hotLocked
                ? svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"/><rect x="9.5" y="11" width="5" height="4.5" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/></svg>`
                : svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"/><path d="M9 12.2l2 2 4-4.2"/></svg>`}
            </span>
            <span class="tele-copy">
              <span class="tele-k">Tank safety</span>
              <span class="tele-v">${wasteStatus.text}</span>
            </span>
          </div>
        </div>

        <!-- Active stage panel -->
        ${finishReady
          ? this._renderFinishStage(snap.online)
          : snap.stage === "draining"
            ? this._renderDrainingStage(snap.online)
            : snap.stage === "add_water"
              ? this._renderAddWaterStage(snap.online)
              : snap.stage === "circulating"
                ? this._renderCirculatingStage(snap.online, snap.remainingS, tempInfo)
                : snap.stage === "cooling"
                  ? this._renderCoolingStage(snap.online, snap.remainingS, tempInfo)
                  : this._renderPrepStage(snap)}
      </div>
    `;
  }

  private _renderPrepStage(snap: {
    online: boolean;
    trayInstalled: boolean | null;
    wasteTankInstalled: boolean | null;
    wasteLevel: FountainSnapshot["wasteLevel"];
    waterTempC: number | null;
  }) {
    const startGate = canStartDeepClean(snap);
    const tooHotToStart =
      snap.waterTempC !== null &&
      Number.isFinite(snap.waterTempC) &&
      snap.waterTempC >= DEEP_CLEAN_START_MAX_TEMP_C;

    return html`
      <div class="stage-body">
        <div class="visual-box">
          ${this._renderPrepSvg()}
        </div>

        <div class="callout" data-tone="warm">
          <span class="callout-icon" aria-hidden="true">
            ${svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>
              Keep pets away. Pour boiling water only into the <strong>metal water tray</strong> —
              never into the plastic clean tank.
            </p>
            <p>Never force the FlowLift module by hand.</p>
          </div>
        </div>

        <div class="checks" aria-label="Pre-flight checks">
          <span class="check-pill" data-state=${snap.online ? "ok" : "fail"}>
            <span class="check-dot"></span>
            ${snap.online ? "Fountain online" : "Fountain offline"}
          </span>
          <span
            class="check-pill"
            data-state=${snap.trayInstalled === false ? "fail" : snap.trayInstalled === null ? "unknown" : "ok"}
          >
            <span class="check-dot"></span>
            ${snap.trayInstalled === false
              ? "Metal tray lifted"
              : snap.trayInstalled === null
                ? "Metal tray unknown"
                : "Metal tray seated"}
          </span>
          <span
            class="check-pill"
            data-state=${snap.wasteTankInstalled === false || snap.wasteLevel === "full"
              ? "fail"
              : snap.wasteLevel === "high"
                ? "warn"
                : "ok"}
          >
            <span class="check-dot"></span>
            ${snap.wasteTankInstalled === false
              ? "Waste tank removed"
              : snap.wasteLevel === "full"
                ? "Waste tank full"
                : snap.wasteLevel === "high"
                  ? "Waste tank nearly full"
                  : "Waste tank ready"}
          </span>
          ${tooHotToStart
            ? html`
                <span class="check-pill" data-state="fail">
                  <span class="check-dot"></span>
                  Water still hot
                </span>
              `
            : nothing}
        </div>

        <div class="actions">
          <button
            type="button"
            class="btn btn-primary"
            ?disabled=${!startGate.allowed || this._busyAction === "start"}
            @click=${this._onStart}
          >
            ${this._busyAction === "start" ? "Starting deep clean…" : "Start deep clean"}
          </button>
          ${!startGate.allowed && startGate.reason
            ? html`<p class="gate-note" role="status">${startGate.reason}</p>`
            : nothing}
        </div>
      </div>
    `;
  }

  private _renderDrainingStage(online: boolean) {
    return html`
      <div class="stage-body">
        <div class="visual-box">
          <div class="spinner-wrap" role="progressbar" aria-label="Draining water tray">
            <svg class="spinner-svg" viewBox="0 0 124 124" aria-hidden="true">
              <circle
                cx="62"
                cy="62"
                r="52"
                fill="none"
                stroke="color-mix(in srgb, var(--primary-text-color) 11%, transparent)"
                stroke-width="8"
              ></circle>
              <circle
                class="spin-ring"
                cx="62"
                cy="62"
                r="52"
                fill="none"
                stroke="var(--dc-hydro)"
                stroke-width="8"
                stroke-linecap="round"
                stroke-dasharray="92 240"
              ></circle>
            </svg>
            <span class="spinner-center" aria-hidden="true">
              ${svg`<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 19h14"/></svg>`}
            </span>
          </div>
        </div>

        <h3 class="stage-headline">Draining water tray &amp; lowering FlowLift…</h3>
        <p class="stage-subtext">
          Wait a moment until FlowLift finishes lowering. Never push the FlowLift module by hand.
        </p>

        <div class="actions">
          <button
            type="button"
            class="btn btn-outline"
            ?disabled=${!online || this._busyAction === "stop"}
            @click=${this._onStopImmediate}
          >
            ${this._busyAction === "stop" ? "Cancelling…" : "Cancel"}
          </button>
        </div>
      </div>
    `;
  }

  private _renderAddWaterStage(online: boolean) {
    return html`
      <div class="stage-body">
        <div class="visual-box">
          ${this._renderPourSvg()}
        </div>

        <h3 class="stage-headline">
          FlowLift is lowered. Slowly pour boiling water into the metal water tray up to the MAX line.
        </h3>
        <p class="stage-subtext">
          Founty starts automatically once it senses hot water (113 °F+), or tap below when finished pouring.
        </p>

        <div class="callout" data-tone="warm">
          <span class="callout-icon" aria-hidden="true">
            ${svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>Pour directly into the stainless-steel tray — never into the plastic clean water tank.</p>
          </div>
        </div>

        <div class="actions">
          <button
            type="button"
            class="btn btn-warm"
            ?disabled=${!online || this._busyAction === "confirm"}
            @click=${this._onConfirmAdded}
          >
            ${this._busyAction === "confirm"
              ? "Starting 5-min clean…"
              : "I've poured boiling water — Start 5-min clean"}
          </button>
          <button
            type="button"
            class="btn btn-outline"
            ?disabled=${!online || this._busyAction === "stop"}
            @click=${this._onStopImmediate}
          >
            ${this._busyAction === "stop" ? "Cancelling…" : "Cancel"}
          </button>
        </div>
      </div>
    `;
  }

  private _renderCirculatingStage(
    online: boolean,
    remainingS: number | null,
    tempInfo: { text: string; isHot: boolean },
  ) {
    const ring = deepCleanProgressRing(remainingS, DEEP_CLEAN_CIRCULATE_TOTAL_S, DIAL_RADIUS);
    return html`
      <div class="stage-body">
        <div class="visual-box">
          <div class="dial-wrap" role="timer" aria-label="Sanitizing countdown ${ring.clockText}">
            <svg class="dial-svg" viewBox="0 0 152 152" aria-hidden="true">
              <defs>
                <linearGradient id="dc-warm-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f59e0b"></stop>
                  <stop offset="100%" stop-color="#ea580c"></stop>
                </linearGradient>
              </defs>
              <circle class="dial-track" cx="76" cy="76" r=${DIAL_RADIUS}></circle>
              <circle
                class="dial-arc"
                cx="76"
                cy="76"
                r=${DIAL_RADIUS}
                stroke="url(#dc-warm-grad)"
                stroke-dasharray=${ring.circumference}
                stroke-dashoffset=${ring.dashOffset}
              ></circle>
            </svg>
            <div class="dial-center">
              <span class="dial-clock">${ring.clockText}</span>
              <span class="dial-total">of 05:00</span>
            </div>
          </div>
        </div>

        <h3 class="stage-headline">Sanitizing pump &amp; tray</h3>

        <span class="temp-badge" data-hot=${String(tempInfo.isHot)}>
          Water temp ${tempInfo.text}
        </span>

        <div class="callout" data-tone="warm">
          <span class="callout-icon" aria-hidden="true">
            ${svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"/><rect x="9.5" y="11" width="5" height="4.5" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>
              Drain locked while water is hot so boiling water never warps the plastic waste tank.
            </p>
            <p>Keep cats away until the cool-down cycle completes.</p>
          </div>
        </div>

        <div class="actions">
          ${this._confirmStopArmed
            ? html`
                <div class="stop-confirm-box" role="alert">
                  <p class="stop-confirm-text">
                    Water is still hot — wait for cool-down before draining so the waste tank isn't damaged.
                    Tap again to stop pump.
                  </p>
                  <button
                    type="button"
                    class="btn btn-danger"
                    ?disabled=${!online || this._busyAction === "stop"}
                    @click=${() => this._onStopWithHotGuard(true)}
                  >
                    ${this._busyAction === "stop" ? "Stopping…" : "Tap again to stop pump"}
                  </button>
                  <button type="button" class="btn btn-quiet" @click=${this._onCancelStopArm}>
                    Keep sanitizing
                  </button>
                </div>
              `
            : html`
                <button
                  type="button"
                  class="btn btn-outline"
                  ?disabled=${!online || this._busyAction === "stop"}
                  @click=${() => this._onStopWithHotGuard(true)}
                >
                  Stop early
                </button>
              `}
        </div>
      </div>
    `;
  }

  private _renderCoolingStage(
    online: boolean,
    remainingS: number | null,
    tempInfo: { text: string; isHot: boolean },
  ) {
    const ring = deepCleanProgressRing(remainingS, DEEP_CLEAN_COOLING_TOTAL_S, DIAL_RADIUS);
    return html`
      <div class="stage-body">
        <div class="visual-box">
          <div class="dial-wrap" role="timer" aria-label="Cooling countdown ${ring.clockText}">
            <svg class="dial-svg" viewBox="0 0 152 152" aria-hidden="true">
              <defs>
                <linearGradient id="dc-cool-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#38bdf8"></stop>
                  <stop offset="100%" stop-color="#0d9488"></stop>
                </linearGradient>
              </defs>
              <circle class="dial-track" cx="76" cy="76" r=${DIAL_RADIUS}></circle>
              <circle
                class="dial-arc"
                cx="76"
                cy="76"
                r=${DIAL_RADIUS}
                stroke="url(#dc-cool-grad)"
                stroke-dasharray=${ring.circumference}
                stroke-dashoffset=${ring.dashOffset}
              ></circle>
            </svg>
            <div class="dial-center">
              <span class="dial-clock">${ring.clockText}</span>
              <span class="dial-total">of 10:00</span>
            </div>
          </div>
        </div>

        <h3 class="stage-headline">Cooling down safely</h3>

        <span class="temp-badge" data-hot=${String(tempInfo.isHot)}>
          Water temp ${tempInfo.text}
        </span>

        <div class="callout" data-tone="cool">
          <span class="callout-icon" aria-hidden="true">
            ${svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>Fresh water flush unlocks automatically once the water cools down.</p>
          </div>
        </div>

        <div class="actions">
          ${this._confirmStopArmed
            ? html`
                <div class="stop-confirm-box" role="alert">
                  <p class="stop-confirm-text">
                    Water is still hot — wait for cool-down before draining so the waste tank isn't damaged.
                    Tap again to end early.
                  </p>
                  <button
                    type="button"
                    class="btn btn-danger"
                    ?disabled=${!online || this._busyAction === "stop"}
                    @click=${this._onStopImmediate}
                  >
                    ${this._busyAction === "stop" ? "Stopping…" : "Tap again to stop"}
                  </button>
                  <button type="button" class="btn btn-quiet" @click=${this._onCancelStopArm}>
                    Keep cooling
                  </button>
                </div>
              `
            : html`
                <button
                  type="button"
                  class="btn btn-outline"
                  ?disabled=${!online || this._busyAction === "stop"}
                  @click=${() => this._onStopWithHotGuard(tempInfo.isHot)}
                >
                  Stop early
                </button>
              `}
        </div>
      </div>
    `;
  }

  private _renderFinishStage(online: boolean) {
    return html`
      <div class="stage-body">
        <div class="visual-box">
          <div class="finish-badge" aria-hidden="true">
            ${svg`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`}
          </div>
        </div>

        <h3 class="stage-headline">Deep clean complete — water has cooled!</h3>
        <p class="stage-subtext">
          Flush out the cooled water and refill the metal tray with fresh water from the clean tank.
        </p>

        <div class="actions">
          <button
            type="button"
            class="btn btn-primary"
            ?disabled=${!online || this._busyAction === "flush"}
            @click=${this._onFlushAfterFinish}
          >
            ${this._busyAction === "flush" ? "Flushing…" : "Flush & refill fresh water"}
          </button>
          <button type="button" class="btn btn-outline" @click=${this._onDoneFinish}>
            Done
          </button>
        </div>
      </div>
    `;
  }

  /** Clean architectural SVG of the stainless-steel water tray with gentle rising steam curves. */
  private _renderPrepSvg() {
    return svg`
      <svg class="visual-svg tray" viewBox="0 0 220 116" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dc-steel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
            <stop offset="50%" stop-color="#e2e8f0" stop-opacity="0.82"></stop>
            <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
          </linearGradient>
          <linearGradient id="dc-steel-body" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.58"></stop>
            <stop offset="100%" stop-color="#64748b" stop-opacity="0.32"></stop>
          </linearGradient>
        </defs>

        <!-- Gentle rising steam curves -->
        <path
          class="steam-line s1"
          d="M78 46 C73 36, 83 28, 78 16"
          stroke="#f59e0b"
          stroke-width="2.4"
          stroke-linecap="round"
        ></path>
        <path
          class="steam-line s2"
          d="M110 42 C105 30, 115 22, 110 10"
          stroke="#ea580c"
          stroke-width="2.6"
          stroke-linecap="round"
        ></path>
        <path
          class="steam-line s3"
          d="M142 46 C137 36, 147 28, 142 16"
          stroke="#f59e0b"
          stroke-width="2.4"
          stroke-linecap="round"
        ></path>

        <!-- Base pedestal hint -->
        <rect
          x="52"
          y="92"
          width="116"
          height="14"
          rx="6"
          fill="currentColor"
          fill-opacity="0.08"
          stroke="currentColor"
          stroke-opacity="0.16"
          stroke-width="1.2"
        ></rect>

        <!-- Cantilevered 304 stainless-steel drinking tray -->
        <path
          d="M28 60 L192 60 L176 92 L44 92 Z"
          fill="url(#dc-steel-body)"
          stroke="currentColor"
          stroke-opacity="0.34"
          stroke-width="1.6"
          stroke-linejoin="round"
        ></path>
        <!-- Crisp top rim -->
        <rect
          x="22"
          y="54"
          width="176"
          height="9"
          rx="4.5"
          fill="url(#dc-steel)"
          stroke="currentColor"
          stroke-opacity="0.38"
          stroke-width="1.4"
        ></rect>
        <!-- Recessed FlowLift center valve -->
        <path
          d="M95 63 L125 63 L120 74 L100 74 Z"
          fill="currentColor"
          fill-opacity="0.14"
          stroke="currentColor"
          stroke-opacity="0.3"
          stroke-width="1.2"
          stroke-linejoin="round"
        ></path>
        <!-- Subtle label caption -->
        <text
          x="110"
          y="86"
          text-anchor="middle"
          font-size="9.5"
          font-weight="600"
          fill="currentColor"
          fill-opacity="0.68"
          font-family="inherit"
        >Metal water tray</text>
      </svg>
    `;
  }

  /** Clean vector diagram of a kettle pouring boiling water into the stainless tray up to MAX. */
  private _renderPourSvg() {
    return svg`
      <svg class="visual-svg pour" viewBox="0 0 260 138" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dc-hot-water" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fb923c" stop-opacity="0.58"></stop>
            <stop offset="100%" stop-color="#ea580c" stop-opacity="0.32"></stop>
          </linearGradient>
          <linearGradient id="dc-tray-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
            <stop offset="50%" stop-color="#e2e8f0" stop-opacity="0.85"></stop>
            <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
          </linearGradient>
        </defs>

        <!-- Tilted geometric kettle (top-left) -->
        <g transform="translate(22 8) rotate(28 40 28)">
          <!-- Kettle handle -->
          <path
            d="M16 14 C4 14, 4 40, 16 40"
            stroke="currentColor"
            stroke-opacity="0.58"
            stroke-width="3.2"
            stroke-linecap="round"
            fill="none"
          ></path>
          <!-- Kettle body -->
          <path
            d="M20 12 L56 12 L62 46 C62 49, 59 52, 55 52 L21 52 C17 52, 14 49, 14 46 Z"
            fill="currentColor"
            fill-opacity="0.11"
            stroke="currentColor"
            stroke-opacity="0.58"
            stroke-width="1.8"
            stroke-linejoin="round"
          ></path>
          <!-- Lid -->
          <path
            d="M23 12 L53 12 L48 7 L28 7 Z"
            fill="currentColor"
            fill-opacity="0.22"
            stroke="currentColor"
            stroke-opacity="0.52"
            stroke-width="1.4"
            stroke-linejoin="round"
          ></path>
          <!-- Pour spout -->
          <path
            d="M57 18 L72 13 L61 28"
            fill="currentColor"
            fill-opacity="0.12"
            stroke="currentColor"
            stroke-opacity="0.58"
            stroke-width="1.8"
            stroke-linejoin="round"
          ></path>
        </g>

        <!-- Pouring boiling water stream -->
        <path
          d="M90 36 C112 40, 122 62, 124 93"
          stroke="#ea580c"
          stroke-width="4"
          stroke-linecap="round"
          stroke-opacity="0.34"
        ></path>
        <path
          class="pour-stream"
          d="M90 36 C112 40, 122 62, 124 93"
          stroke="#f59e0b"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-dasharray="6 6"
        ></path>

        <!-- Subtle rising heat wisps above tray -->
        <path
          class="steam-line s1"
          d="M158 72 C154 64, 162 58, 158 49"
          stroke="#f59e0b"
          stroke-width="2"
          stroke-linecap="round"
        ></path>
        <path
          class="steam-line s2"
          d="M180 74 C176 66, 184 60, 180 51"
          stroke="#ea580c"
          stroke-width="2"
          stroke-linecap="round"
        ></path>

        <!-- Stainless-steel water tray cutaway (bottom-center/right) -->
        <!-- Hot water fill up to MAX line -->
        <path
          d="M66 95 L206 95 L196 116 L76 116 Z"
          fill="url(#dc-hot-water)"
        ></path>

        <!-- Tray walls -->
        <path
          d="M54 80 L218 80 L199 118 L73 118 Z"
          fill="none"
          stroke="currentColor"
          stroke-opacity="0.46"
          stroke-width="2"
          stroke-linejoin="round"
        ></path>
        <!-- Stainless top rim -->
        <rect
          x="48"
          y="75"
          width="176"
          height="7"
          rx="3.5"
          fill="url(#dc-tray-rim)"
          stroke="currentColor"
          stroke-opacity="0.44"
          stroke-width="1.3"
        ></rect>

        <!-- Lowered FlowLift valve resting low inside tray -->
        <rect
          x="119"
          y="108"
          width="34"
          height="8"
          rx="3"
          fill="currentColor"
          fill-opacity="0.22"
          stroke="currentColor"
          stroke-opacity="0.4"
          stroke-width="1.2"
        ></rect>

        <!-- Highlighted dashed MAX line -->
        <line
          x1="67"
          y1="95"
          x2="205"
          y2="95"
          stroke="#ea580c"
          stroke-width="2"
          stroke-dasharray="5 3"
        ></line>

        <!-- Highlighted MAX badge pill on right -->
        <rect x="210" y="86" width="40" height="18" rx="9" fill="#ea580c"></rect>
        <text
          x="230"
          y="98.5"
          text-anchor="middle"
          font-size="10"
          font-weight="700"
          fill="#ffffff"
          font-family="inherit"
        >MAX</text>

        <!-- Caption beneath tray -->
        <text
          x="136"
          y="133"
          text-anchor="middle"
          font-size="10.5"
          font-weight="600"
          fill="currentColor"
          fill-opacity="0.72"
          font-family="inherit"
        >Stainless-steel water tray</text>
      </svg>
    `;
  }
}

if (!customElements.get("kibble-deep-clean-card")) {
  customElements.define("kibble-deep-clean-card", KibbleDeepCleanCard);
}

const customCards = ((window as unknown as { customCards?: Array<Record<string, unknown>> }).customCards ??= []);
if (!customCards.some((c) => c.type === "kibble-deep-clean-card")) {
  customCards.push({
    type: "kibble-deep-clean-card",
    name: "Kibble Boiling Water Deep Clean",
    description: "Guided 5-step boiling water deep clean wizard with live temperature, drain safety lock, and countdown dial for Founty.",
    preview: true,
  });
}

declare global {
  interface HTMLElementTagNameMap {
    "kibble-deep-clean-card": KibbleDeepCleanCard;
  }
}
