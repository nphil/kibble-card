/** Kibble Cat Health & Hydration Card (`custom:kibble-cat-health-card`).
 *
 * Household-wide per-cat health tiles backed by `kibble/household/stats`:
 *  - Bespoke geometric vector cat portraits (`viewBox="0 0 88 88"`) for Kitty, Pancake, and any
 *    enrolled cat (tinted smoothly with the cat's assigned color).
 *  - Crisp circular hydration progress ring (cool cyan-blue) showing today's intake vs daily goal
 *    and drink count / last drink time.
 *  - Warm amber nutrition block showing today's meals, active eating time, and last meal time.
 *  - Theme-native HA tokens so it looks at home in stock HA light/dark and custom themes, with
 *    zero horizontal overflow down to 360px mobile viewports.
 */

import { LitElement, css, html, nothing, svg } from "lit";
import type {
  HomeAssistant,
  HouseholdCatStats,
  HouseholdStatsResponse,
  KibbleCatHealthCardConfig,
} from "./types";
import {
  DEFAULT_DAILY_WATER_GOAL_ML,
  buildHouseholdStatsMessage,
  catPortraitKind,
  catStatusBadge,
  formatHydrationGoal,
  formatHydrationSubtitle,
  formatNutritionSummary,
  hydrationRingMetrics,
  kibbleHealthWatchKey,
  safeCatColor,
} from "./lib/cat-health";

const POLL_INTERVAL_MS = 30_000;
const WATCH_DEBOUNCE_MS = 400;
const RING_RADIUS = 25;

export class KibbleCatHealthCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    previewData: { attribute: false },
    _data: { state: true },
    _loading: { state: true },
    _error: { state: true },
  };

  declare hass: HomeAssistant | undefined;
  declare private _config: KibbleCatHealthCardConfig | undefined;
  /** Optional preview payload for local visual harness / demos. */
  declare previewData: HouseholdStatsResponse | undefined;
  declare private _data: HouseholdStatsResponse | null;
  declare private _loading: boolean;
  declare private _error: string | null;

  private _pollTimer: ReturnType<typeof setInterval> | null = null;
  private _debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private _lastWatchKey: string | null = null;
  private _lastGoalKey: number | undefined = undefined;
  private _requestGen = 0;
  private _hasInitialFetch = false;

  constructor() {
    super();
    this._data = null;
    this._loading = false;
    this._error = null;
  }

  setConfig(config: KibbleCatHealthCardConfig): void {
    this._config = { ...config };
  }

  getCardSize(): number {
    const count = (this.previewData ?? this._data)?.cats.length ?? 2;
    return Math.max(3, Math.ceil(count / 2) * 3);
  }

  static getStubConfig(): KibbleCatHealthCardConfig {
    return {
      type: "custom:kibble-cat-health-card",
      daily_water_goal_ml: 200,
    };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._startPolling();
    if (this.hass && !this.previewData) {
      this._hasInitialFetch = true;
      this._lastGoalKey = this._config?.daily_water_goal_ml;
      this._lastWatchKey = kibbleHealthWatchKey(this.hass);
      void this._fetchStats();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopPolling();
    this._clearDebounce();
    this._requestGen += 1;
    this._loading = false;
  }

  protected willUpdate(): void {
    if (this.previewData) return;
    if (!this.hass) return;

    const goal = this._config?.daily_water_goal_ml;
    if (!this._hasInitialFetch) {
      this._hasInitialFetch = true;
      this._lastGoalKey = goal;
      this._lastWatchKey = kibbleHealthWatchKey(this.hass);
      void this._fetchStats();
      return;
    }

    if (goal !== this._lastGoalKey) {
      this._lastGoalKey = goal;
      void this._fetchStats();
      return;
    }

    const nextWatchKey = kibbleHealthWatchKey(this.hass);
    if (nextWatchKey !== this._lastWatchKey) {
      this._lastWatchKey = nextWatchKey;
      this._scheduleDebouncedFetch();
    }
  }

  private _startPolling(): void {
    this._stopPolling();
    this._pollTimer = setInterval(() => {
      if (!this.previewData && this.hass) {
        void this._fetchStats();
      }
    }, POLL_INTERVAL_MS);
  }

  private _stopPolling(): void {
    if (this._pollTimer !== null) {
      clearInterval(this._pollTimer);
      this._pollTimer = null;
    }
  }

  private _scheduleDebouncedFetch(): void {
    this._clearDebounce();
    this._debounceTimer = setTimeout(() => {
      this._debounceTimer = null;
      if (!this.previewData && this.hass) {
        void this._fetchStats();
      }
    }, WATCH_DEBOUNCE_MS);
  }

  private _clearDebounce(): void {
    if (this._debounceTimer !== null) {
      clearTimeout(this._debounceTimer);
      this._debounceTimer = null;
    }
  }

  private async _fetchStats(): Promise<void> {
    const hass = this.hass;
    if (!hass?.callWS) return;
    const gen = ++this._requestGen;
    if (!this._data) this._loading = true;
    try {
      const result = (await hass.callWS(buildHouseholdStatsMessage(this._config))) as HouseholdStatsResponse;
      if (gen !== this._requestGen) return;
      this._data = {
        cats: Array.isArray(result?.cats) ? result.cats : [],
        devices: result?.devices ?? { feeders: 0, fountains: 0 },
      };
      this._error = null;
    } catch (err) {
      if (gen !== this._requestGen) return;
      const msg = err instanceof Error ? err.message : "Could not reach Kibble";
      this._error = msg;
    } finally {
      if (gen === this._requestGen) {
        this._loading = false;
      }
    }
  }

  private _locale(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  static styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      --kibble-hydro: var(--info-color, #38bdf8);
      --kibble-hydro-strong: #0284c7;
      --kibble-nutrition: #f59e0b;
      --kibble-nutrition-ink: #b45309;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    ha-card {
      overflow: hidden;
      display: block;
      padding: 14px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .card-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
      margin: 0 0 12px;
      min-width: 0;
    }

    .card-title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      line-height: 1.3;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .sync-note {
      font-size: 12px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      flex: 0 0 auto;
    }

    .cat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
      gap: 12px;
      min-width: 0;
      max-width: 100%;
    }

    .cat-tile {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 14px;
      min-width: 0;
      max-width: 100%;
      border-radius: calc(var(--ha-card-border-radius, 12px) - 2px);
      background: color-mix(in srgb, var(--primary-text-color) 3.2%, transparent);
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }

    .cat-top {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .portrait-wrap {
      position: relative;
      width: 68px;
      height: 68px;
      flex: 0 0 68px;
      border-radius: 50%;
    }

    .portrait-wrap svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .portrait-wrap[data-live="drinking"] {
      box-shadow: 0 0 0 2.5px var(--kibble-hydro);
    }

    .portrait-wrap[data-live="eating"] {
      box-shadow: 0 0 0 2.5px var(--kibble-nutrition);
    }

    .portrait-wrap[data-live="present"] {
      box-shadow: 0 0 0 2.5px var(--cat-accent, var(--kibble-hydro));
    }

    .cat-ident {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 5px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .cat-name {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      line-height: 1.2;
      color: var(--primary-text-color);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.3;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }

    .status-pill[data-tone="drinking"] {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--kibble-hydro) 18%, transparent);
    }

    .status-pill[data-tone="eating"] {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--kibble-nutrition) 18%, transparent);
    }

    .status-pill[data-tone="present"] {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--cat-accent, #3fa7a0) 18%, transparent);
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex: 0 0 auto;
      background: currentColor;
    }

    .status-pill[data-tone="drinking"] .status-dot {
      background: var(--kibble-hydro);
    }

    .status-pill[data-tone="eating"] .status-dot {
      background: var(--kibble-nutrition);
    }

    .status-pill[data-tone="present"] .status-dot {
      background: var(--cat-accent, #3fa7a0);
    }

    .status-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Hydration block: crisp circular SVG ring + plain-language metrics */
    .hydration-block {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      min-width: 0;
      background: color-mix(in srgb, var(--kibble-hydro) 8%, transparent);
      border: 1px solid color-mix(in srgb, var(--kibble-hydro) 20%, transparent);
    }

    .ring-box {
      position: relative;
      width: 60px;
      height: 60px;
      flex: 0 0 60px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ring-svg {
      width: 60px;
      height: 60px;
      transform: rotate(-90deg);
    }

    .ring-track {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      stroke-width: 5.5;
    }

    .ring-progress {
      fill: none;
      stroke: var(--kibble-hydro);
      stroke-width: 5.5;
      stroke-linecap: round;
    }

    @media (prefers-reduced-motion: no-preference) {
      .ring-progress {
        transition: stroke-dashoffset 260ms ease;
      }
    }

    .ring-pct {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
    }

    .hydration-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .block-label {
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .hydration-numbers {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 5px;
      line-height: 1.25;
      font-variant-numeric: tabular-nums;
    }

    .hydration-amount {
      font-size: 17px;
      font-weight: 700;
      color: var(--primary-text-color);
    }

    .hydration-goal {
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .hydration-sub {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Nutrition block: warm amber pill row */
    .nutrition-block {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      min-width: 0;
      background: color-mix(in srgb, var(--kibble-nutrition) 10%, transparent);
      border: 1px solid color-mix(in srgb, var(--kibble-nutrition) 24%, transparent);
    }

    .nutrition-icon {
      width: 34px;
      height: 34px;
      flex: 0 0 34px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--kibble-nutrition) 18%, transparent);
      color: var(--kibble-nutrition);
    }

    .nutrition-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .nutrition-headline {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-text-color);
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    .nutrition-detail {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .state-box {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 4px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }

    .retry-btn {
      appearance: none;
      padding: 8px 14px;
      min-height: 36px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      flex: 0 0 auto;
    }

    .retry-btn:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  `;

  private _renderPortrait(name: string, color: string, index: number) {
    const kind = catPortraitKind(name);
    const uid = `kh-${index}-${kind}`;

    if (kind === "kitty") {
      // Kitty: warm brown-gray mackerel tabby portrait inspired by avatar_kitty.jpg
      return svg`
        <svg viewBox="0 0 88 88" role="img" aria-label="${name} portrait">
          <defs>
            <clipPath id="${uid}-clip">
              <circle cx="44" cy="44" r="41" />
            </clipPath>
            <linearGradient id="${uid}-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#c9b498" stop-opacity="0.24" />
              <stop offset="100%" stop-color="#8b735b" stop-opacity="0.16" />
            </linearGradient>
            <linearGradient id="${uid}-coat" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stop-color="#c4ae92" />
              <stop offset="58%" stop-color="#9e876e" />
              <stop offset="100%" stop-color="#7c6650" />
            </linearGradient>
            <linearGradient id="${uid}-eye" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#d2be56" />
              <stop offset="55%" stop-color="#94b358" />
              <stop offset="100%" stop-color="#648341" />
            </linearGradient>
          </defs>
          <circle cx="44" cy="44" r="41" fill="url(#${uid}-bg)" />
          <g clip-path="url(#${uid}-clip)">
            <!-- Neck & shoulders with mackerel stripes -->
            <path d="M20 88 C23 73 31 66 44 66 C57 66 65 73 68 88 Z" fill="#89725a" />
            <path d="M31 74 C36 77 52 77 57 74" fill="none" stroke="#36281f" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />
            <path d="M27 81 C35 84 53 84 61 81" fill="none" stroke="#36281f" stroke-width="2.2" stroke-linecap="round" opacity="0.6" />
            <!-- Sculpted pointed ears with warm tan rims & dusty-pink inner ear -->
            <path d="M23 40 L19 15 C19 13.5 20.8 12.8 22.2 13.8 L38 26 Z" fill="#8e765e" stroke="#c8b092" stroke-width="1.2" stroke-linejoin="round" />
            <path d="M65 40 L69 15 C69 13.5 67.2 12.8 65.8 13.8 L50 26 Z" fill="#8e765e" stroke="#c8b092" stroke-width="1.2" stroke-linejoin="round" />
            <path d="M24.5 34 L22.5 18.8 L34.2 27.6 Z" fill="#deb4a9" opacity="0.88" />
            <path d="M63.5 34 L65.5 18.8 L53.8 27.6 Z" fill="#deb4a9" opacity="0.88" />
            <!-- Soft cream ear tufts -->
            <path d="M27 30 L31 28 M61 30 L57 28" stroke="#efe4d6" stroke-width="1.4" stroke-linecap="round" opacity="0.85" />
            <!-- Head silhouette -->
            <path d="M44 22 C58 22 68 32 68 46 C68 59 58.5 70 44 70 C29.5 70 20 59 20 46 C20 32 30 22 44 22 Z" fill="url(#${uid}-coat)" />
            <!-- Subtle sandy crown highlight -->
            <ellipse cx="44" cy="34" rx="14" ry="8" fill="#d3bfa5" opacity="0.38" />
            <!-- Bold dark mackerel tabby forehead M & crown stripes (from avatar_kitty.jpg) -->
            <path d="M44 22.5 L44 34.5" stroke="#2c2119" stroke-width="2.3" stroke-linecap="round" />
            <path d="M38.5 23.5 C39 28 38 32 36 35.5" fill="none" stroke="#2c2119" stroke-width="2.1" stroke-linecap="round" />
            <path d="M49.5 23.5 C49 28 50 32 52 35.5" fill="none" stroke="#2c2119" stroke-width="2.1" stroke-linecap="round" />
            <path d="M33.5 26 C34.5 30 34 33 32 36.5" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.85" />
            <path d="M54.5 26 C53.5 30 54 33 56 36.5" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.85" />
            <!-- Classic cheek stripes sweeping from eye corners -->
            <path d="M22.5 47.5 C26 48 29 49.2 31.5 50.5" fill="none" stroke="#2c2119" stroke-width="1.9" stroke-linecap="round" opacity="0.82" />
            <path d="M23.5 53 C27 53.5 30 54.4 32.5 55.2" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.72" />
            <path d="M65.5 47.5 C62 48 59 49.2 56.5 50.5" fill="none" stroke="#2c2119" stroke-width="1.9" stroke-linecap="round" opacity="0.82" />
            <path d="M64.5 53 C61 53.5 58 54.4 55.5 55.2" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.72" />
            <!-- Light cream muzzle & chin -->
            <path d="M33 55 C33 49.5 38 47 44 47 C50 47 55 49.5 55 55 C55 62.5 50 67.5 44 67.5 C38 67.5 33 62.5 33 55 Z" fill="#efe4d6" />
            <!-- Subtle eye-ring cream highlights -->
            <path d="M29 41.5 C32 39 36.5 39 39.5 41.5" fill="none" stroke="#efe4d6" stroke-width="1.3" stroke-linecap="round" opacity="0.7" />
            <path d="M48.5 41.5 C51.5 39 56 39 59 41.5" fill="none" stroke="#efe4d6" stroke-width="1.3" stroke-linecap="round" opacity="0.7" />
            <!-- Bright green-amber almond eyes -->
            <path d="M28.5 44.5 C30.8 40.5 37.2 40.5 39.5 44.8 C37.2 48.2 31 48.2 28.5 44.5 Z" fill="url(#${uid}-eye)" stroke="#241b15" stroke-width="1.4" stroke-linejoin="round" />
            <path d="M48.5 44.8 C50.8 40.5 57.2 40.5 59.5 44.5 C57 48.2 50.8 48.2 48.5 44.8 Z" fill="url(#${uid}-eye)" stroke="#241b15" stroke-width="1.4" stroke-linejoin="round" />
            <!-- Crisp dark pupils & catchlights -->
            <ellipse cx="34.2" cy="44.5" rx="2.1" ry="3.1" fill="#171311" />
            <ellipse cx="53.8" cy="44.5" rx="2.1" ry="3.1" fill="#171311" />
            <circle cx="35.3" cy="43.1" r="1.15" fill="#ffffff" />
            <circle cx="54.9" cy="43.1" r="1.15" fill="#ffffff" />
            <circle cx="33.1" cy="45.8" r="0.55" fill="#ffffff" opacity="0.75" />
            <circle cx="52.7" cy="45.8" r="0.55" fill="#ffffff" opacity="0.75" />
            <!-- Terracotta-pink nose & serene calm mouth -->
            <path d="M40.8 53.2 C42.4 52.3 45.6 52.3 47.2 53.2 L44 56.6 Z" fill="#c77a71" />
            <path d="M44 56.6 L44 58.6 M44 58.6 C42.6 60.4 40.4 60.6 39.2 59.6 M44 58.6 C45.4 60.4 47.6 60.6 48.8 59.6" fill="none" stroke="#4c3a2d" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
            <!-- Delicate whiskers -->
            <path d="M16 54 L31 55.5 M15 58.5 L31 58.2 M72 54 L57 55.5 M73 58.5 L57 58.2" stroke="#f5eee5" stroke-width="1" stroke-linecap="round" opacity="0.72" />
          </g>
          <circle cx="44" cy="44" r="41" fill="none" stroke="#b99e80" stroke-opacity="0.45" stroke-width="1.5" />
        </svg>
      `;
    }

    if (kind === "pancake") {
      // Pancake: sleek jet-black shorthair with tall ears & golden-amber eyes (inspired by avatar_pancake.jpg)
      return svg`
        <svg viewBox="0 0 88 88" role="img" aria-label="${name} portrait">
          <defs>
            <clipPath id="${uid}-clip">
              <circle cx="44" cy="44" r="41" />
            </clipPath>
            <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#475569" stop-opacity="0.16" />
            </linearGradient>
            <linearGradient id="${uid}-coat" x1="0.15" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stop-color="#2c3342" />
              <stop offset="48%" stop-color="#1b202a" />
              <stop offset="100%" stop-color="#11141c" />
            </linearGradient>
            <linearGradient id="${uid}-ear" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#a69eb0" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#5d5868" stop-opacity="0.52" />
            </linearGradient>
            <linearGradient id="${uid}-eye" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fde047" />
              <stop offset="52%" stop-color="#f59e0b" />
              <stop offset="100%" stop-color="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="44" cy="44" r="41" fill="url(#${uid}-bg)" />
          <g clip-path="url(#${uid}-clip)">
            <!-- Sleek obsidian neck/shoulders with subtle cool slate rim -->
            <path d="M21 88 C24 72 32 66 44 66 C56 66 64 72 67 88 Z" fill="#171b24" />
            <path d="M23.5 87 C26 74.5 32.5 68.5 41 67.2" fill="none" stroke="#64748b" stroke-width="1.3" stroke-linecap="round" opacity="0.55" />
            <!-- Tall sculpted ears with cool slate rim highlight & pale inner ear (from avatar_pancake.jpg) -->
            <path d="M23 41 L19.5 11.5 C19.5 9.8 21.5 9.2 22.8 10.4 L38.5 26 Z" fill="#181c26" stroke="#5b6a82" stroke-width="1.25" stroke-linejoin="round" />
            <path d="M65 41 L68.5 11.5 C68.5 9.8 66.5 9.2 65.2 10.4 L49.5 26 Z" fill="#181c26" stroke="#5b6a82" stroke-width="1.25" stroke-linejoin="round" />
            <path d="M25 35 L22.8 15.8 L34.5 27.2 Z" fill="url(#${uid}-ear)" />
            <path d="M63 35 L65.2 15.8 L53.5 27.2 Z" fill="url(#${uid}-ear)" />
            <!-- Delicate inner ear tufts -->
            <path d="M26.5 31 L30.8 29 M61.5 31 L57.2 29" stroke="#cbd5e1" stroke-width="1.1" stroke-linecap="round" opacity="0.45" />
            <!-- Sleek shorthair head with refined cool-slate rim sheen -->
            <path d="M44 23 C57.5 23 66.8 33 66.8 46.5 C66.8 59.5 57.5 69.8 44 69.8 C30.5 69.8 21.2 59.5 21.2 46.5 C21.2 33 30.5 23 44 23 Z" fill="url(#${uid}-coat)" stroke="#526078" stroke-width="1.15" />
            <!-- Soft glossy fur highlight across forehead/crown -->
            <path d="M31 30.5 C36 26.2 52 26.2 57 30.5" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" opacity="0.34" />
            <path d="M24.8 49.5 C25.5 57 30 63.5 37 66.8" fill="none" stroke="#64748b" stroke-width="1.2" stroke-linecap="round" opacity="0.35" />
            <!-- Subtle sculpted muzzle pad plane -->
            <ellipse cx="44" cy="57.8" rx="10.2" ry="7.6" fill="#252c39" opacity="0.7" />
            <!-- Luminous amber-gold almond eyes -->
            <path d="M28.5 45 C30.8 40.6 37.3 40.6 39.6 45.2 C37.2 48.8 30.9 48.8 28.5 45 Z" fill="url(#${uid}-eye)" stroke="#090b10" stroke-width="1.35" stroke-linejoin="round" />
            <path d="M48.4 45.2 C50.7 40.6 57.2 40.6 59.5 45 C57.1 48.8 50.8 48.8 48.4 45.2 Z" fill="url(#${uid}-eye)" stroke="#090b10" stroke-width="1.35" stroke-linejoin="round" />
            <!-- Crisp dark vertical pupils & specular catchlights -->
            <ellipse cx="34.2" cy="45" rx="2.0" ry="3.2" fill="#0d1016" />
            <ellipse cx="53.8" cy="45" rx="2.0" ry="3.2" fill="#0d1016" />
            <circle cx="35.3" cy="43.5" r="1.2" fill="#ffffff" />
            <circle cx="54.9" cy="43.5" r="1.2" fill="#ffffff" />
            <circle cx="33.1" cy="46.4" r="0.55" fill="#fef3c7" opacity="0.8" />
            <circle cx="52.7" cy="46.4" r="0.55" fill="#fef3c7" opacity="0.8" />
            <!-- Charcoal nose with slate sheen & calm mouth -->
            <path d="M40.9 53.5 C42.5 52.6 45.5 52.6 47.1 53.5 L44 56.8 Z" fill="#323b4c" stroke="#64748b" stroke-width="0.6" />
            <path d="M44 56.8 L44 58.7 M44 58.7 C42.6 60.4 40.6 60.6 39.4 59.6 M44 58.7 C45.4 60.4 47.4 60.6 48.6 59.6" fill="none" stroke="#64748b" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
            <!-- Fine silver-slate whiskers -->
            <path d="M15.5 54 L31 55.6 M14.5 58.5 L31 58.4 M72.5 54 L57 55.6 M73.5 58.5 L57 58.4" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" opacity="0.52" />
          </g>
          <circle cx="44" cy="44" r="41" fill="none" stroke="#64748b" stroke-opacity="0.48" stroke-width="1.5" />
        </svg>
      `;
    }

    // Generic refined geometric cat portrait softly tinted with the cat's assigned color
    return svg`
      <svg viewBox="0 0 88 88" role="img" aria-label="${name} portrait">
        <defs>
          <clipPath id="${uid}-clip">
            <circle cx="44" cy="44" r="41" />
          </clipPath>
        </defs>
        <circle cx="44" cy="44" r="41" fill="${color}" fill-opacity="0.14" />
        <g clip-path="url(#${uid}-clip)">
          <!-- Shoulders -->
          <path d="M21 88 C24 73 32 66 44 66 C56 66 64 73 67 88 Z" fill="${color}" fill-opacity="0.62" />
          <!-- Pointed ears -->
          <path d="M23 41 L19.5 14 C19.5 12.5 21.4 11.8 22.7 12.9 L38.5 26 Z" fill="${color}" fill-opacity="0.82" />
          <path d="M65 41 L68.5 14 C68.5 12.5 66.6 11.8 65.3 12.9 L49.5 26 Z" fill="${color}" fill-opacity="0.82" />
          <path d="M25 35 L23 18.2 L34.5 27.6 Z" fill="#f3d5ce" fill-opacity="0.72" />
          <path d="M63 35 L65 18.2 L53.5 27.6 Z" fill="#f3d5ce" fill-opacity="0.72" />
          <!-- Head silhouette -->
          <path d="M44 22.5 C57.8 22.5 67.2 32.5 67.2 46.2 C67.2 59.2 57.8 69.8 44 69.8 C30.2 69.8 20.8 59.2 20.8 46.2 C20.8 32.5 30.2 22.5 44 22.5 Z" fill="${color}" fill-opacity="0.88" />
          <!-- Soft crown sheen -->
          <path d="M32 29.5 C37 25.8 51 25.8 56 29.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.28" />
          <!-- Light cream muzzle -->
          <path d="M33.5 55.2 C33.5 50 38.2 47.5 44 47.5 C49.8 47.5 54.5 50 54.5 55.2 C54.5 62.2 49.8 67 44 67 C38.2 67 33.5 62.2 33.5 55.2 Z" fill="#f5efe6" fill-opacity="0.92" />
          <!-- Expressive eyes -->
          <path d="M28.8 44.8 C31 40.8 37.2 40.8 39.4 45 C37.1 48.4 31.1 48.4 28.8 44.8 Z" fill="#fbbf24" stroke="#1f2430" stroke-width="1.35" stroke-linejoin="round" />
          <path d="M48.6 45 C50.8 40.8 57 40.8 59.2 44.8 C56.9 48.4 50.9 48.4 48.6 45 Z" fill="#fbbf24" stroke="#1f2430" stroke-width="1.35" stroke-linejoin="round" />
          <ellipse cx="34.2" cy="44.8" rx="2" ry="3" fill="#171923" />
          <ellipse cx="53.8" cy="44.8" rx="2" ry="3" fill="#171923" />
          <circle cx="35.2" cy="43.5" r="1.1" fill="#ffffff" />
          <circle cx="54.8" cy="43.5" r="1.1" fill="#ffffff" />
          <!-- Nose & calm smile -->
          <path d="M41 53.4 C42.5 52.5 45.5 52.5 47 53.4 L44 56.6 Z" fill="#d1847b" />
          <path d="M44 56.6 L44 58.6 M44 58.6 C42.6 60.2 40.6 60.4 39.4 59.5 M44 58.6 C45.4 60.2 47.4 60.4 48.6 59.5" fill="none" stroke="#475569" stroke-width="1.3" stroke-linecap="round" />
          <!-- Whiskers -->
          <path d="M16 54 L31.2 55.6 M15 58.4 L31.2 58.2 M72 54 L56.8 55.6 M73 58.4 L56.8 58.2" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.62" />
        </g>
        <circle cx="44" cy="44" r="41" fill="none" stroke="${color}" stroke-opacity="0.45" stroke-width="1.5" />
      </svg>
    `;
  }

  private _renderCatTile(cat: HouseholdCatStats, index: number, now: Date) {
    const accent = safeCatColor(cat.color, index);
    const badge = catStatusBadge(cat, now);
    const goalMl =
      typeof this._config?.daily_water_goal_ml === "number" && this._config.daily_water_goal_ml > 0
        ? this._config.daily_water_goal_ml
        : typeof cat.daily_water_goal_ml === "number" && cat.daily_water_goal_ml > 0
          ? cat.daily_water_goal_ml
          : DEFAULT_DAILY_WATER_GOAL_ML;
    const pct =
      typeof cat.hydration_pct === "number" && Number.isFinite(cat.hydration_pct)
        ? cat.hydration_pct
        : goalMl > 0
          ? (cat.water_ml_today / goalMl) * 100
          : 0;
    const ring = hydrationRingMetrics(pct, RING_RADIUS);
    const hydrationGoal = formatHydrationGoal(cat.water_ml_today, goalMl);
    const hydrationSub = formatHydrationSubtitle(cat, this._locale());
    const nutrition = formatNutritionSummary(cat, now);

    return html`
      <article class="cat-tile" style=${`--cat-accent:${accent}`}>
        <div class="cat-top">
          <div class="portrait-wrap" data-live=${badge.live ? badge.tone : "none"}>
            ${this._renderPortrait(cat.name, accent, index)}
          </div>
          <div class="cat-ident">
            <h3 class="cat-name">${cat.name}</h3>
            <span class="status-pill" data-tone=${badge.tone}>
              ${badge.live ? html`<span class="status-dot" aria-hidden="true"></span>` : nothing}
              <span class="status-text">${badge.label}</span>
            </span>
          </div>
        </div>

        <div class="hydration-block" aria-label="${cat.name} hydration">
          <div class="ring-box">
            <svg class="ring-svg" viewBox="0 0 60 60" aria-hidden="true">
              <circle class="ring-track" cx="30" cy="30" r=${RING_RADIUS} />
              <circle
                class="ring-progress"
                cx="30"
                cy="30"
                r=${RING_RADIUS}
                stroke-dasharray=${ring.circumference.toFixed(2)}
                stroke-dashoffset=${ring.dashOffset.toFixed(2)}
              />
            </svg>
            <span class="ring-pct">${ring.displayPct}%</span>
          </div>
          <div class="hydration-info">
            <span class="block-label">Hydration today</span>
            <div class="hydration-numbers">
              <span class="hydration-amount">${hydrationGoal.amountText}</span>
              <span class="hydration-goal">${hydrationGoal.goalText}</span>
            </div>
            <span class="hydration-sub">${hydrationSub}</span>
          </div>
        </div>

        <div class="nutrition-block" aria-label="${cat.name} nutrition">
          <div class="nutrition-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5,14C5,11.8 6.8,10 9,10H15C17.2,10 19,11.8 19,14L20.5,18.5C20.8,19.4 20.1,20.5 19.1,20.5H4.9C3.9,20.5 3.2,19.4 3.5,18.5L5,14M8.5,8.5A1.5,1.5 0 0,0 10,7A1.5,1.5 0 0,0 8.5,5.5A1.5,1.5 0 0,0 7,7A1.5,1.5 0 0,0 8.5,8.5M12,7.5A1.5,1.5 0 0,0 13.5,6A1.5,1.5 0 0,0 12,4.5A1.5,1.5 0 0,0 10.5,6A1.5,1.5 0 0,0 12,7.5M15.5,8.5A1.5,1.5 0 0,0 17,7A1.5,1.5 0 0,0 15.5,5.5A1.5,1.5 0 0,0 14,7A1.5,1.5 0 0,0 15.5,8.5Z" />
            </svg>
          </div>
          <div class="nutrition-info">
            <span class="nutrition-headline">${nutrition.headline}</span>
            ${nutrition.detail ? html`<span class="nutrition-detail">${nutrition.detail}</span>` : nothing}
          </div>
        </div>
      </article>
    `;
  }

  render() {
    const data = this.previewData ?? this._data;
    const title = this._config?.title?.trim() ?? "";
    const now = new Date();
    const showReconnecting = Boolean(this._error && data);

    return html`
      <ha-card>
        ${title || showReconnecting
          ? html`
              <div class="card-header">
                ${title ? html`<h2 class="card-title">${title}</h2>` : html`<span></span>`}
                ${showReconnecting ? html`<span class="sync-note">Reconnecting…</span>` : nothing}
              </div>
            `
          : nothing}

        ${!data && this._error
          ? html`
              <div class="state-box" role="alert">
                <span>Couldn't load cat stats.</span>
                <button type="button" class="retry-btn" @click=${() => void this._fetchStats()}>Try again</button>
              </div>
            `
          : !data && this._loading
            ? html`<div class="state-box">Loading cat health stats…</div>`
            : data && data.cats.length === 0
              ? html`<div class="state-box">No cats enrolled yet. Add a cat in Kibble to track hydration and meals.</div>`
              : data
                ? html`
                    <div class="cat-grid">
                      ${data.cats.map((cat, idx) => this._renderCatTile(cat, idx, now))}
                    </div>
                  `
                : html`<div class="state-box">Waiting for Home Assistant…</div>`}
      </ha-card>
    `;
  }
}

if (!customElements.get("kibble-cat-health-card")) {
  customElements.define("kibble-cat-health-card", KibbleCatHealthCard);
}

const customCards = ((window as unknown as { customCards?: Array<Record<string, unknown>> }).customCards ??= []);
if (!customCards.some((c) => c.type === "kibble-cat-health-card")) {
  customCards.push({
    type: "kibble-cat-health-card",
    name: "Kibble Cat Health & Hydration",
    description: "Household cat portraits with live hydration progress rings and daily meal activity across Kibble devices.",
    preview: true,
  });
}

declare global {
  interface HTMLElementTagNameMap {
    "kibble-cat-health-card": KibbleCatHealthCard;
  }
}
