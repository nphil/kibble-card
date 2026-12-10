/** True-to-hardware 2D architectural front-elevation SVG of the Petkit Eversweet Ultra AI (W7H).
 *
 * Closely follows the real unit's unmistakable silhouette:
 *  - Upper + side wrap-around translucent 5.0 L Clean Water Tank (inverted-U arch + side handle)
 *  - Recessed inner electronics bay: glossy dark status pill (mic/cam/Wi-Fi + clean/waste icons),
 *    left fresh-water refill spout, right sculpted downward-angled AI camera hood, and center
 *    ribbed gray FlowLift / SpringFlow ramp descending into the basin
 *  - Wide cantilevered 304 stainless steel drinking tray with crisp outer rim
 *  - Translucent frosted 1.8 L Waste Water Tank seated directly beneath the drinking tray
 *
 * Physically accurate per-cycle animations:
 *  - circulating / drinking: SpringFlow laminar stream down center gray ramp + center tray ripples
 *  - refilling: active waves/bubbles in the arched 5 L Clean Tank + brisk pour from left refill spout
 *  - draining: spouts off; drain drops fall straight from tray underside into bottom 1.8 L Waste Tank
 *  - flushing: full OneWay rinse (left fresh pour + center tray sweep + active drain to bottom waste)
 *  - heating: warm amber thermal underglow + subtle rising wisps beneath/above the stainless tray
 */

import { LitElement, css, html, nothing, svg } from "lit";
import {
  presentCleanTank,
  presentWasteTank,
  type CleanTankLevel,
  type FountainActivity,
  type TankTone,
  type WasteTankLevel,
} from "../lib/fountain-status";

/** Vertical span of the arched 5.0 L Clean Tank cutaway (top arch + both side columns). */
const CLEAN_TOP = 34;
const CLEAN_BOTTOM = 176;
const CLEAN_SPAN = CLEAN_BOTTOM - CLEAN_TOP;

/** Vertical span of the bottom 1.8 L Waste Tank cutaway directly underneath the drinking tray. */
const WASTE_TOP = 207;
const WASTE_BOTTOM = 270;
const WASTE_SPAN = WASTE_BOTTOM - WASTE_TOP;

const TONE_DOT: Record<TankTone, string> = {
  ok: "var(--kibble-hydro, #0284c7)",
  warn: "var(--kibble-amber-dark, #d97706)",
  alert: "var(--error-color, #db4437)",
  unknown: "var(--secondary-text-color, #8b98a6)",
};

export class KibbleFountainArt extends LitElement {
  static properties = {
    darkMode: { type: Boolean },
    online: { type: Boolean },
    cleanLevel: { type: String },
    cleanPercent: { type: Number },
    cleanInstalled: { attribute: false },
    wasteLevel: { type: String },
    wastePercent: { type: Number },
    wasteInstalled: { attribute: false },
    trayInstalled: { attribute: false },
    activity: { type: String },
    heatingNow: { type: Boolean },
    childLock: { type: Boolean },
    nightVision: { type: Boolean },
    waterTempText: { type: String },
    hasHeater: { type: Boolean },
    heaterEnabled: { type: Boolean },
  };

  declare darkMode: boolean;
  declare online: boolean;
  declare cleanLevel: CleanTankLevel;
  declare cleanPercent: number | null;
  declare cleanInstalled: boolean | null;
  declare wasteLevel: WasteTankLevel;
  declare wastePercent: number | null;
  declare wasteInstalled: boolean | null;
  declare trayInstalled: boolean | null;
  declare activity: FountainActivity;
  declare heatingNow: boolean;
  declare childLock: boolean;
  declare nightVision: boolean;
  declare waterTempText: string;
  declare hasHeater: boolean;
  declare heaterEnabled: boolean;

  constructor() {
    super();
    this.darkMode = false;
    this.online = true;
    this.cleanLevel = "unknown";
    this.cleanPercent = null;
    this.cleanInstalled = true;
    this.wasteLevel = "unknown";
    this.wastePercent = null;
    this.wasteInstalled = true;
    this.trayInstalled = true;
    this.activity = "idle";
    this.heatingNow = false;
    this.childLock = false;
    this.nightVision = false;
    this.waterTempText = "—";
    this.hasHeater = false;
    this.heaterEnabled = false;
  }

  static styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
    }

    .stage {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 10px 6px 0;
      min-width: 0;
      background: transparent;
      border: none;
    }

    .art-wrap {
      width: 100%;
      display: flex;
      justify-content: center;
      box-sizing: border-box;
    }

    /* Clean architectural water temperature readout (upgrades to heater toggle when module installed) */
    .temp-badge {
      position: absolute;
      top: 0;
      right: 0;
      z-index: 2;
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 28px;
      padding: 4px 9px;
      border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      background: color-mix(in srgb, var(--primary-text-color) 5%, var(--ha-card-background, var(--card-background-color, #171e29)));
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      line-height: 1;
      transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
    }

    .temp-badge svg {
      color: var(--kibble-hydro-bright, #38bdf8);
      flex: 0 0 auto;
    }

    button.temp-badge {
      cursor: pointer;
    }

    button.temp-badge:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--primary-text-color) 24%, transparent);
    }

    button.temp-badge:focus-visible {
      outline: 2px solid var(--kibble-hydro, #0284c7);
      outline-offset: 2px;
    }

    button.temp-badge:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .temp-badge.heater-on {
      border-color: color-mix(in srgb, #f59e0b 52%, transparent);
      background: color-mix(in srgb, #f59e0b 18%, var(--card-background-color, #161b24));
      color: #fbbf24;
    }

    .temp-badge.heater-on svg {
      color: #f59e0b;
    }

    .tank-hit {
      cursor: pointer;
    }

    .stage[data-heating="true"] {
      background:
        radial-gradient(
          ellipse 72% 36% at 50% 68%,
          color-mix(in srgb, #f59e0b 19%, transparent),
          transparent 72%
        ),
        radial-gradient(
          ellipse 74% 40% at 50% 28%,
          color-mix(in srgb, var(--kibble-hydro, #0284c7) 9%, transparent),
          transparent 74%
        ),
        color-mix(in srgb, var(--primary-text-color) 3.6%, transparent);
    }

    .stage[data-online="false"] {
      opacity: 0.62;
    }

    .art {
      width: 100%;
      max-width: 274px;
      height: auto;
      display: block;
      user-select: none;
    }

    /* Physically distinct animation layers */
    .spring-flow,
    .refill-stream,
    .clean-wave,
    .clean-bubbles,
    .drain-drops,
    .waste-wave,
    .heat-wisps {
      opacity: 0;
      transition: opacity 240ms ease;
    }

    /* Circulating / Drinking: center SpringFlow ramp streams into stainless tray */
    .stage[data-activity="circulating"] .spring-flow,
    .stage[data-activity="drinking"] .spring-flow {
      opacity: 1;
    }

    /* Refilling: fresh water drawn from arched 5 L Clean Tank & poured via left spout */
    .stage[data-activity="refilling"] .refill-stream,
    .stage[data-activity="refilling"] .clean-wave,
    .stage[data-activity="refilling"] .clean-bubbles {
      opacity: 1;
    }

    /* Draining: tray drains straight down into bottom 1.8 L Waste Tank */
    .stage[data-activity="draining"] .drain-drops,
    .stage[data-activity="draining"] .waste-wave {
      opacity: 1;
    }

    /* Flushing: full OneWay rinse (left fresh pour + center flow + bottom waste drain) */
    .stage[data-activity="flushing"] .refill-stream,
    .stage[data-activity="flushing"] .spring-flow,
    .stage[data-activity="flushing"] .clean-wave,
    .stage[data-activity="flushing"] .clean-bubbles,
    .stage[data-activity="flushing"] .drain-drops,
    .stage[data-activity="flushing"] .waste-wave {
      opacity: 1;
    }

    .stage[data-heating="true"] .heat-wisps {
      opacity: 1;
    }

    .stage[data-activity="circulating"] .ramp-stream,
    .stage[data-activity="drinking"] .ramp-stream {
      stroke-dasharray: 7 6;
      animation: kf-stream 0.9s linear infinite;
    }

    .stage[data-activity="flushing"] .ramp-stream {
      stroke-dasharray: 9 5;
      animation: kf-stream 0.55s linear infinite;
    }

    .stage[data-activity="refilling"] .refill-jet,
    .stage[data-activity="flushing"] .refill-jet {
      stroke-dasharray: 8 5;
      animation: kf-stream 0.5s linear infinite;
    }

    .stage[data-activity="circulating"] .ripple-ring,
    .stage[data-activity="drinking"] .ripple-ring,
    .stage[data-activity="refilling"] .refill-ripple,
    .stage[data-activity="flushing"] .ripple-ring,
    .stage[data-activity="flushing"] .refill-ripple {
      transform-box: fill-box;
      transform-origin: center;
      animation: kf-ripple 1.65s ease-out infinite;
    }

    .ripple-ring-b {
      animation-delay: 0.8s;
    }

    .stage[data-activity="refilling"] .clean-wave-path,
    .stage[data-activity="flushing"] .clean-wave-path {
      animation: kf-wave 2.3s linear infinite;
    }

    .stage[data-activity="draining"] .waste-wave-path,
    .stage[data-activity="flushing"] .waste-wave-path {
      animation: kf-wave 2.5s linear infinite reverse;
    }

    .stage[data-activity="refilling"] .bubble,
    .stage[data-activity="flushing"] .bubble {
      animation: kf-bubble 2.1s ease-in infinite;
    }
    .bubble-b {
      animation-delay: 0.6s;
      animation-duration: 2.5s;
    }
    .bubble-c {
      animation-delay: 1.15s;
      animation-duration: 1.9s;
    }

    .stage[data-activity="draining"] .drain-drop,
    .stage[data-activity="flushing"] .drain-drop {
      animation: kf-drop 0.82s ease-in infinite;
    }
    .drain-drop-b {
      animation-delay: 0.27s;
    }
    .drain-drop-c {
      animation-delay: 0.54s;
    }

    .stage[data-heating="true"] .heat-wisp {
      animation: kf-heat 2.3s ease-in-out infinite;
    }
    .heat-wisp-b {
      animation-delay: 0.75s;
    }
    .heat-wisp-c {
      animation-delay: 1.5s;
    }

    @keyframes kf-wave {
      from { transform: translateX(0); }
      to { transform: translateX(-28px); }
    }

    @keyframes kf-bubble {
      0% { transform: translateY(0); opacity: 0; }
      20% { opacity: 0.8; }
      100% { transform: translateY(-44px); opacity: 0; }
    }

    @keyframes kf-stream {
      from { stroke-dashoffset: 13; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes kf-ripple {
      0% { transform: scale(0.5); opacity: 0.78; }
      100% { transform: scale(1.48); opacity: 0; }
    }

    @keyframes kf-drop {
      0% { transform: translateY(0); opacity: 0; }
      22% { opacity: 0.88; }
      100% { transform: translateY(34px); opacity: 0; }
    }

    @keyframes kf-heat {
      0% { transform: translateY(3px); opacity: 0; }
      45% { opacity: 0.62; }
      100% { transform: translateY(-8px); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .clean-wave-path,
      .waste-wave-path,
      .bubble,
      .ramp-stream,
      .refill-jet,
      .ripple-ring,
      .refill-ripple,
      .drain-drop,
      .heat-wisp {
        animation: none !important;
      }
    }

    .dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      flex: 0 0 auto;
    }
  `;

  private _selectTank(tank: "clean" | "waste") {
    this.dispatchEvent(
      new CustomEvent("tank-detail-requested", {
        detail: { tank },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _toggleHeater() {
    this.dispatchEvent(
      new CustomEvent("heater-toggle-requested", {
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    const clean = presentCleanTank(this.cleanLevel, this.cleanPercent, this.cleanInstalled);
    const waste = presentWasteTank(this.wasteLevel, this.wastePercent, this.wasteInstalled);
    const isDark = this.darkMode;
    const effectiveActivity: FountainActivity =
      !this.online || this.trayInstalled === false ? "offline" : this.activity;

    const cleanFillH = Math.round(clean.fillFraction * CLEAN_SPAN);
    const cleanFillY = CLEAN_BOTTOM - cleanFillH;
    const wasteFillH = Math.round(waste.fillFraction * WASTE_SPAN);
    const wasteFillY = WASTE_BOTTOM - wasteFillH;

    const cleanGrad =
      clean.tone === "alert"
        ? "url(#kf-clean-alert)"
        : clean.tone === "warn"
          ? "url(#kf-clean-warn)"
          : "url(#kf-clean-ok)";

    const wasteGrad =
      waste.tone === "alert"
        ? "url(#kf-waste-alert)"
        : waste.tone === "warn"
          ? "url(#kf-waste-warn)"
          : "url(#kf-waste-ok)";

    const shellFill = isDark ? "url(#kf-shell-dark)" : "url(#kf-shell-light)";
    const faceFill = isDark ? "url(#kf-face-dark)" : "url(#kf-face-light)";
    const baseFill = isDark ? "url(#kf-base-dark)" : "url(#kf-base-light)";
    const shellStroke = isDark ? "rgba(255,255,255,0.16)" : "rgba(15,23,42,0.14)";
    const glassBg = isDark ? "#0d1623" : "#e3edf6";
    const drainDropColor = isDark ? "#cbd5e1" : "#64748b";
    const streamStroke = isDark ? "#7dd3fc" : "#0284c7";
    const rippleStroke = isDark ? "#bae6fd" : "#0ea5e9";
    const trayRimFill = isDark ? "#283343" : "#f4f7fb";
    const trayRimStroke = isDark ? "rgba(255,255,255,0.18)" : "rgba(15,23,42,0.14)";

    const ariaLabel = `Petkit Eversweet Ultra AI fountain: ${clean.label} ${clean.stateWord}, ${waste.label} ${waste.stateWord}`;

    return html`
      <div
        class="stage"
        data-online=${String(this.online)}
        data-activity=${effectiveActivity}
        data-heating=${String(this.heatingNow && this.online)}
      >
        ${this.hasHeater
          ? html`
              <button
                type="button"
                class=${`temp-badge ${this.heaterEnabled ? "heater-on" : ""}`}
                aria-pressed=${String(this.heaterEnabled)}
                ?disabled=${!this.online}
                @click=${this._toggleHeater}
                aria-label=${`Warm water heater ${this.heaterEnabled ? "on" : "off"}, current water temperature ${this.waterTempText === "—" ? "not available" : this.waterTempText}`}
                title="Toggle warm water heater"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15,13V5A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z"/></svg>
                <span>${this.waterTempText}</span>
              </button>
            `
          : this.waterTempText === "—"
            ? nothing
            : html`
              <div
                class="temp-badge"
                aria-label=${`Water temperature ${this.waterTempText}`}
                title="Current water temperature"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15,13V5A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z"/></svg>
                <span>${this.waterTempText}</span>
              </div>
            `}
        <div class="art-wrap">
          <svg class="art" viewBox="0 0 320 294" role="img" aria-label=${ariaLabel}>
          <defs>
            <radialGradient id="kf-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.30" />
              <stop offset="68%" stop-color="#000000" stop-opacity="0.10" />
              <stop offset="100%" stop-color="#000000" stop-opacity="0" />
            </radialGradient>

            <linearGradient id="kf-shell-light" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#e5ebf2" />
              <stop offset="16%" stop-color="#ffffff" />
              <stop offset="50%" stop-color="#f7f9fc" />
              <stop offset="84%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#dce4ee" />
            </linearGradient>

            <linearGradient id="kf-shell-dark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#19222e" />
              <stop offset="18%" stop-color="#2a3647" />
              <stop offset="50%" stop-color="#222d3c" />
              <stop offset="82%" stop-color="#2a3647" />
              <stop offset="100%" stop-color="#141c26" />
            </linearGradient>

            <linearGradient id="kf-face-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#e9eff6" />
            </linearGradient>

            <linearGradient id="kf-face-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#202a38" />
              <stop offset="100%" stop-color="#151d28" />
            </linearGradient>

            <linearGradient id="kf-base-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#eef3f8" />
              <stop offset="100%" stop-color="#d5dfe9" />
            </linearGradient>

            <linearGradient id="kf-base-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1d2634" />
              <stop offset="100%" stop-color="#111722" />
            </linearGradient>

            <linearGradient id="kf-steel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#7c8a99" />
              <stop offset="24%" stop-color="#d4dde7" />
              <stop offset="50%" stop-color="#f8fafc" />
              <stop offset="76%" stop-color="#cbd5e1" />
              <stop offset="100%" stop-color="#6b7886" />
            </linearGradient>

            <linearGradient id="kf-ramp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#9aa6b4" />
              <stop offset="100%" stop-color="#5d6977" />
            </linearGradient>

            <linearGradient id="kf-clean-ok" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.90" />
              <stop offset="48%" stop-color="#22b0e8" stop-opacity="0.90" />
              <stop offset="100%" stop-color="#026aa7" stop-opacity="0.96" />
            </linearGradient>

            <linearGradient id="kf-clean-warn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fcd34d" stop-opacity="0.90" />
              <stop offset="100%" stop-color="#d97706" stop-opacity="0.95" />
            </linearGradient>

            <linearGradient id="kf-clean-alert" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fca5a5" stop-opacity="0.90" />
              <stop offset="100%" stop-color="#dc2626" stop-opacity="0.95" />
            </linearGradient>

            <linearGradient id="kf-waste-ok" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#475569" stop-opacity="0.88" />
            </linearGradient>

            <linearGradient id="kf-waste-warn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.82" />
              <stop offset="100%" stop-color="#b45309" stop-opacity="0.94" />
            </linearGradient>

            <linearGradient id="kf-waste-alert" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f87171" stop-opacity="0.86" />
              <stop offset="100%" stop-color="#b91c1c" stop-opacity="0.96" />
            </linearGradient>

            <radialGradient id="kf-heat-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.54" />
              <stop offset="65%" stop-color="#ea580c" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#ea580c" stop-opacity="0" />
            </radialGradient>

            <!-- Inverted-U arched 5.0 L Clean Water Tank wrapping over top & down both sides -->
            <clipPath id="kf-arch-clean">
              <path d="M54,46 Q54,34 66,34 L254,34 Q266,34 266,46 L266,170 Q266,176 260,176 L242,176 Q237,176 237,170 L237,84 Q237,63 216,63 L104,63 Q83,63 83,84 L83,170 Q83,176 78,176 L60,176 Q54,176 54,170 Z" />
            </clipPath>

            <!-- Translucent 1.8 L Waste Water Tank directly beneath the cantilevered drinking tray -->
            <clipPath id="kf-waste-clip">
              <path d="M77,207 L243,207 L235,263 Q234,270 225,270 L95,270 Q86,270 85,263 Z" />
            </clipPath>
          </defs>

          <!-- Ground shadow -->
          <ellipse cx="160" cy="283" rx="116" ry="8" fill="url(#kf-shadow)" />

          <!-- Side carry handle pivot tab (upper right, signature Eversweet Ultra detail) -->
          <path
            d="M274,34 L284,41 Q288,44 287,50 L283,59 Q281,62 277,60 L274,56 Z"
            fill=${shellFill}
            stroke=${shellStroke}
            stroke-width="1.1"
          />
          <circle cx="279" cy="45" r="2.3" fill="none" stroke=${shellStroke} stroke-width="1" />

          <!-- Lower base housing flanks (left & right columns supporting the unit + waste tank) -->
          <path
            d="M46,178 L274,178 L274,258 Q274,274 256,274 L64,274 Q46,274 46,258 Z"
            fill=${baseFill}
            stroke=${shellStroke}
            stroke-width="1.2"
          />
          <!-- Lower-right base lock notch (matching real side tank latch) -->
          <rect x="256" y="228" width="9" height="18" rx="4.5" fill="none" stroke=${shellStroke} stroke-width="1.1" />

          <!-- Upper 5.0 L Clean Water Tank outer shell (lifts slightly if unseated) -->
          <g
            class="tank-hit"
            transform=${clean.installed === false ? "translate(0,-6)" : ""}
            @click=${() => this._selectTank("clean")}
          >
            <title>${`Clean tank: ${clean.stateWord} — tap for details`}</title>
            <!-- Outer frosted tank shell -->
            <path
              d="M46,36 Q46,20 64,20 L256,20 Q274,20 274,36 L274,174 Q274,182 264,182 L56,182 Q46,182 46,174 Z"
              fill=${shellFill}
              stroke=${clean.installed === false ? "#db4437" : shellStroke}
              stroke-width=${clean.installed === false ? "1.6" : "1.25"}
              stroke-dasharray=${clean.installed === false ? "5 4" : "none"}
            />
            <!-- Sleek matte top lid cap -->
            <path
              d="M54,23 Q58,15 74,15 L246,15 Q262,15 266,23 L262,28 L58,28 Z"
              fill=${isDark ? "#2d3a4b" : "#ffffff"}
              stroke=${shellStroke}
              stroke-width="1"
            />

            <!-- Cutaway frosted glass backdrop of the arched 5.0 L Clean Tank -->
            <path
              d="M54,46 Q54,34 66,34 L254,34 Q266,34 266,46 L266,170 Q266,176 260,176 L242,176 Q237,176 237,170 L237,84 Q237,63 216,63 L104,63 Q83,63 83,84 L83,170 Q83,176 78,176 L60,176 Q54,176 54,170 Z"
              fill=${glassBg}
              stroke=${isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.10)"}
              stroke-width="1"
            />

            <!-- Live 5.0 L Clean Water level clipped cleanly inside the inverted-U arch -->
            <g clip-path="url(#kf-arch-clean)">
              ${cleanFillH > 0
                ? svg`
                    <rect x="52" y=${cleanFillY} width="216" height=${cleanFillH + 6} fill=${cleanGrad} />
                    <g class="clean-wave">
                      <path
                        class="clean-wave-path"
                        d="M46,${cleanFillY + 1} Q53,${cleanFillY - 4} 60,${cleanFillY + 1} T74,${cleanFillY + 1} T88,${cleanFillY + 1} T102,${cleanFillY + 1} T116,${cleanFillY + 1} T130,${cleanFillY + 1} T144,${cleanFillY + 1} T158,${cleanFillY + 1} T172,${cleanFillY + 1} T186,${cleanFillY + 1} T200,${cleanFillY + 1} T214,${cleanFillY + 1} T228,${cleanFillY + 1} T242,${cleanFillY + 1} T256,${cleanFillY + 1} T270,${cleanFillY + 1} T284,${cleanFillY + 1} T298,${cleanFillY + 1} L298,${cleanFillY + 12} L46,${cleanFillY + 12} Z"
                        fill="#bae6fd"
                        opacity="0.46"
                      />
                    </g>
                    <g class="clean-bubbles">
                      <circle class="bubble" cx="68" cy="168" r="2.1" fill="#e0f2fe" />
                      <circle class="bubble bubble-b" cx="251" cy="164" r="1.9" fill="#e0f2fe" />
                      <circle class="bubble bubble-c" cx="73" cy="150" r="1.7" fill="#e0f2fe" />
                    </g>
                  `
                : nothing}
              <!-- Frosted column specular vertical highlights -->
              <rect x="58" y="42" width="5" height="126" rx="2.5" fill="#ffffff" opacity=${isDark ? "0.10" : "0.42"} />
              <rect x="257" y="42" width="5" height="126" rx="2.5" fill="#ffffff" opacity=${isDark ? "0.08" : "0.34"} />
            </g>

            <!-- Volumetric ticks along left frosted tank window -->
            <g stroke=${isDark ? "#ffffff" : "#334155"} stroke-width="1" stroke-linecap="round" opacity="0.28">
              <line x1="76" y1="62" x2="81" y2="62" />
              <line x1="77" y1="106" x2="81" y2="106" />
              <line x1="76" y1="148" x2="81" y2="148" />
            </g>
          </g>

          <!-- RECESSED INNER FACEPLATE (nested under the arched Clean Tank) -->
          <path
            d="M88,84 Q88,68 104,68 L216,68 Q232,68 232,84 L232,176 L88,176 Z"
            fill=${faceFill}
            stroke=${shellStroke}
            stroke-width="1.1"
          />

          <!-- Top Dark Glossy Control & Indicator Pill (matching e.g. mic/cam/wifi + clean/waste icons) -->
          <rect x="97" y="76" width="126" height="27" rx="13.5" fill="#0f172a" stroke="rgba(255,255,255,0.12)" stroke-width="0.9" />
          <!-- Left tiny status LEDs: mic, cam, wifi -->
          <circle cx="111" cy="86" r="1.8" fill=${this.online ? "#94a3b8" : "#475569"} />
          <circle cx="119" cy="86" r="1.8" fill=${this.online ? "#22c55e" : "#475569"} />
          <circle cx="115" cy="94" r="1.7" fill=${this.online ? "#38bdf8" : "#475569"} />
          <!-- Center-left Clean Tank LED button -->
          <circle cx="151" cy="89.5" r="7.5" fill="#1e293b" stroke=${TONE_DOT[clean.tone]} stroke-width="1.1" />
          <path d="M151,85.2 C151,85.2 154,88.8 154,90.6 A3,3 0 0,1 148,90.6 C148,88.8 151,85.2 151,85.2 Z" fill=${TONE_DOT[clean.tone]} />
          <!-- Center-right Waste Tank LED button -->
          <circle cx="174" cy="89.5" r="7.5" fill="#1e293b" stroke=${TONE_DOT[waste.tone]} stroke-width="1.1" />
          <path d="M169.8,90.4 Q171.9,88.2 174,90.4 T178.2,90.4" fill="none" stroke=${TONE_DOT[waste.tone]} stroke-width="1.3" stroke-linecap="round" />
          <!-- Right child-lock pip -->
          <circle cx="206" cy="89.5" r="2.1" fill=${this.childLock ? "#f59e0b" : "#334155"} />

          <!-- Left-wall Fresh Water Refill Spout (vertical housing on inner left) -->
          <rect
            x="95"
            y="128"
            width="16"
            height="34"
            rx="4"
            fill=${isDark ? "#283445" : "#eef3f8"}
            stroke=${shellStroke}
            stroke-width="1"
          />
          <rect x="99" y="162" width="8" height="4.5" rx="2" fill="#7c8a99" />

          <!-- Right-side Sculpted Downward-Angled AI Camera Visor & Lens -->
          <path
            d="M178,113 L214,113 Q223,113 223,122 L223,138 Q223,146 214,146 L186,146 Q175,146 175,134 L175,121 Q175,113 178,113 Z"
            fill=${isDark ? "#263242" : "#ffffff"}
            stroke=${shellStroke}
            stroke-width="1"
          />
          <ellipse cx="195" cy="130" rx="10.5" ry="9.2" fill="#1e293b" stroke="#64748b" stroke-width="1.1" />
          <circle cx="195" cy="130" r="5.6" fill="#090d16" />
          <circle cx="193" cy="128" r="1.9" fill="#38bdf8" opacity="0.58" />
          ${this.nightVision && this.online
            ? svg`<circle cx="211" cy="129" r="2" fill="#ef4444" opacity="0.72" />`
            : nothing}

          <!-- PTC Heater warm thermal glow & rising wisps around the drinking tray -->
          ${this.heatingNow && this.online
            ? svg`
                <ellipse cx="160" cy="204" rx="92" ry="12" fill="url(#kf-heat-glow)" />
                <g class="heat-wisps" fill="none" stroke="#fbbf24" stroke-width="1.3" stroke-linecap="round">
                  <path class="heat-wisp" d="M126,174 Q123,168 127,163" />
                  <path class="heat-wisp heat-wisp-b" d="M160,172 Q163,166 159,161" />
                  <path class="heat-wisp heat-wisp-c" d="M194,174 Q191,168 195,163" />
                </g>
              `
            : nothing}

          <!-- BOTTOM: Translucent Frosted 1.8 L Waste Water Tank (directly underneath the drinking tray!) -->
          <g
            class="tank-hit"
            transform=${waste.installed === false ? "translate(0,5)" : ""}
            @click=${() => this._selectTank("waste")}
          >
            <title>${`Waste tank: ${waste.stateWord} — tap for details`}</title>
            <path
              d="M77,207 L243,207 L235,263 Q234,270 225,270 L95,270 Q86,270 85,263 Z"
              fill=${glassBg}
              stroke=${waste.installed === false ? "#db4437" : shellStroke}
              stroke-width=${waste.installed === false ? "1.6" : "1.1"}
              stroke-dasharray=${waste.installed === false ? "5 4" : "none"}
            />
            <g clip-path="url(#kf-waste-clip)">
              ${wasteFillH > 0
                ? svg`
                    <rect x="74" y=${wasteFillY} width="172" height=${wasteFillH + 6} fill=${wasteGrad} />
                    <g class="waste-wave">
                      <path
                        class="waste-wave-path"
                        d="M70,${wasteFillY + 1} Q77,${wasteFillY - 3} 84,${wasteFillY + 1} T98,${wasteFillY + 1} T112,${wasteFillY + 1} T126,${wasteFillY + 1} T140,${wasteFillY + 1} T154,${wasteFillY + 1} T168,${wasteFillY + 1} T182,${wasteFillY + 1} T196,${wasteFillY + 1} T210,${wasteFillY + 1} T224,${wasteFillY + 1} T238,${wasteFillY + 1} T252,${wasteFillY + 1} T266,${wasteFillY + 1} L266,${wasteFillY + 10} L70,${wasteFillY + 10} Z"
                        fill="#e2e8f0"
                        opacity="0.34"
                      />
                    </g>
                  `
                : nothing}
              <!-- Drain droplets falling directly from tray underside into waste tank -->
              <g class="drain-drops">
                <line class="drain-drop" x1="142" y1="208" x2="142" y2="218" stroke=${drainDropColor} stroke-width="2.6" stroke-linecap="round" />
                <line class="drain-drop drain-drop-b" x1="160" y1="207" x2="160" y2="217" stroke=${drainDropColor} stroke-width="2.6" stroke-linecap="round" />
                <line class="drain-drop drain-drop-c" x1="178" y1="208" x2="178" y2="218" stroke=${drainDropColor} stroke-width="2.6" stroke-linecap="round" />
              </g>
              <!-- Subtle frosted specular reflection on front waste window -->
              <rect x="90" y="213" width="6" height="50" rx="3" fill="#ffffff" opacity=${isDark ? "0.09" : "0.38"} />
            </g>
            <!-- Waste tank level ticks -->
            <g stroke=${isDark ? "#ffffff" : "#334155"} stroke-width="1" stroke-linecap="round" opacity="0.26">
              <line x1="227" y1="220" x2="233" y2="220" />
              <line x1="228" y1="239" x2="232" y2="239" />
              <line x1="225" y1="258" x2="231" y2="258" />
            </g>
          </g>

          <!-- FRONT CANTILEVERED 304 STAINLESS STEEL DRINKING TRAY (above Waste Tank!) -->
          <g transform=${this.trayInstalled === false ? "translate(0,-7)" : ""} opacity=${this.trayInstalled === false ? "0.62" : "1"}>
            <!-- Outer white/frosted cantilevered tray shroud -->
            <path
              d="M54,180 Q54,174 64,174 L256,174 Q266,174 266,180 L259,202 Q256,208 246,208 L74,208 Q64,208 61,202 Z"
              fill=${trayRimFill}
              stroke=${this.trayInstalled === false ? "#db4437" : trayRimStroke}
              stroke-width=${this.trayInstalled === false ? "1.6" : "1.15"}
              stroke-dasharray=${this.trayInstalled === false ? "5 4" : "none"}
            />
            <!-- Brushed 304 stainless steel shallow inner basin -->
            <rect x="64" y="179" width="192" height="17" rx="8" fill="url(#kf-steel)" stroke="rgba(15,23,42,0.18)" stroke-width="0.8" />
            <!-- Calm water surface inside stainless basin -->
            <ellipse cx="160" cy="187.5" rx="86" ry="5.5" fill="#38bdf8" opacity=${this.online ? "0.46" : "0.14"} />

            <!-- Center ribbed gray FlowLift / SpringFlow ramp descending into basin -->
            <path
              d="M150,152 L170,152 L166,187 L154,187 Z"
              fill="url(#kf-ramp)"
              stroke="rgba(15,23,42,0.22)"
              stroke-width="0.8"
            />
            <g stroke="rgba(255,255,255,0.26)" stroke-width="0.8">
              <line x1="156" y1="156" x2="157" y2="184" />
              <line x1="160" y1="156" x2="160" y2="184" />
              <line x1="164" y1="156" x2="163" y2="184" />
            </g>

            <!-- Active SpringFlow laminar stream down center gray ramp + concentric ripples -->
            <g class="spring-flow">
              <path
                class="ramp-stream"
                d="M160,155 L160,187"
                fill="none"
                stroke=${streamStroke}
                stroke-width="3.4"
                stroke-linecap="round"
              />
              <ellipse class="ripple-ring" cx="160" cy="188" rx="18" ry="3.4" fill="none" stroke=${rippleStroke} stroke-width="1.5" />
              <ellipse class="ripple-ring ripple-ring-b" cx="160" cy="188" rx="28" ry="4.5" fill="none" stroke=${streamStroke} stroke-width="1.2" />
            </g>

            <!-- Active Fresh Refill pour from left refill spout into stainless tray -->
            <g class="refill-stream">
              <path
                class="refill-jet"
                d="M103,166 C103,174 107,181 112,187"
                fill="none"
                stroke=${streamStroke}
                stroke-width="3"
                stroke-linecap="round"
              />
              <ellipse class="refill-ripple" cx="112" cy="188" rx="14" ry="2.8" fill="none" stroke=${rippleStroke} stroke-width="1.4" />
            </g>
          </g>
          </svg>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("kibble-fountain-art")) {
  customElements.define("kibble-fountain-art", KibbleFountainArt);
}
