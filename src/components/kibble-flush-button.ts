/** Portrait/square vertical-drain press-and-hold Flush button for the Kibble Fountain card.
 *
 * Shares `lib/hold-progress.ts` (3 stage crossings, near-complete tension, smooth ease-out cancel)
 * and `lib/haptics.ts` (`light` on stage crossings, `success` on completion) with the feeder's
 * `kibble-hold-button.ts`, adapted to a water-flush physical metaphor:
 *  - Resting state holds a full calm column of translucent hydro water inside the rounded tile.
 *  - Holding drains the water vertically downward (`scaleY(1 - p)`) with an animated liquid wave
 *    crest and glowing meniscus riding the descending surface.
 *  - Crossing each hold tier (33% / 66% / 86%) steps the hydro accent (sky -> deep hydro -> teal),
 *    pulses a soft edge shock-glow hugging the tile, and triggers a mobile `light` haptic tick.
 *  - Final approach (>= 88%) adds a subtle tension tremble before draining empty with a crisp
 *    teal confirmation flash, checkmark, and `success` haptic.
 *  - Releasing early smoothly refills the water back to full over 300 ms and never fires.
 */

import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { HOLD_TO_FEED_MS } from "../styles/tokens";
import {
  DEFAULT_HOLD_CONFIG,
  HOLD_IDLE,
  holdMarkStagesFired,
  holdNearComplete,
  holdNewlyCrossedStages,
  holdPress,
  holdProgress,
  holdRelease,
  holdTick,
  type HoldConfig,
  type HoldState,
} from "../lib/hold-progress";
import { fireHaptic } from "../lib/haptics";

const SETTLE_MS = 650;
const STATIC_GLOW_MS = 260;
const STATIC_GLOW_COMPLETE_MS = 450;

/** Hydro tier palette stepped at 33% / 66% / 86% hold thresholds: sky -> deep ocean -> fresh teal. */
const TIER_COLORS = ["#38bdf8", "#0284c7", "#14b8a6"] as const;

function easeOutCubic(t: number): number {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

const ICON_DROP = html`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12,2.69L17.66,8.35C20.78,11.47 20.78,16.53 17.66,19.65C14.53,22.78 9.47,22.78 6.34,19.65C3.22,16.53 3.22,11.47 6.34,8.35L12,2.69M12,5.5L7.76,9.76C5.42,12.1 5.42,15.9 7.76,18.24C10.1,20.58 13.9,20.58 16.24,18.24C18.58,15.9 18.58,12.1 16.24,9.76L12,5.5Z"/></svg>`;
const ICON_CHECK = html`<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9,16.17L4.83,12L3.41,13.41L9,19L21,7L19.59,5.59L9,16.17Z"/></svg>`;

export class KibbleFlushButton extends LitElement {
  static properties = {
    label: { type: String },
    sublabel: { type: String },
    disabled: { type: Boolean },
    pending: { type: Boolean },
    holdMs: { type: Number, attribute: "hold-ms" },
  };

  declare label: string;
  declare sublabel: string;
  declare disabled: boolean;
  declare pending: boolean;
  declare holdMs: number;

  private _holdState: HoldState = HOLD_IDLE;
  private _config: HoldConfig = DEFAULT_HOLD_CONFIG;
  private _pointerId: number | null = null;
  private _rafId: number | null = null;
  private _lastFrameMs = 0;
  private _reducedMotion = false;
  private _completed = false;
  private _settleTimer: number | undefined;
  private _staticGlowTimer: number | undefined;

  private _buttonRef = createRef<HTMLButtonElement>();
  private _shockRef = createRef<HTMLSpanElement>();
  private _flashRef = createRef<HTMLSpanElement>();

  constructor() {
    super();
    this.label = "Flush";
    this.sublabel = "Hold";
    this.disabled = false;
    this.pending = false;
    this.holdMs = HOLD_TO_FEED_MS;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopLoop();
    clearTimeout(this._settleTimer);
    clearTimeout(this._staticGlowTimer);
    this._holdState = HOLD_IDLE;
    this._pointerId = null;
  }

  protected firstUpdated(): void {
    this._paintProgress(0);
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("disabled") && this.disabled) this._release();
    if (changed.has("holdMs")) {
      const dur = Number.isFinite(this.holdMs) && this.holdMs > 0 ? this.holdMs : HOLD_TO_FEED_MS;
      this._config = { ...DEFAULT_HOLD_CONFIG, durationMs: dur };
    }
  }

  static styles = css`
    :host {
      display: block;
      min-width: 0;
      height: 100%;
    }

    .wrap {
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 138px;
    }

    .button {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 100%;
      min-height: 138px;
      padding: 14px 10px;
      border-radius: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      isolation: isolate;
      overflow: visible;
      cursor: pointer;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      outline: none;
      font-family: inherit;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 5%, var(--card-background-color, #171e29));
      border: 1px solid color-mix(in srgb, var(--c, #38bdf8) 38%, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
      --kibble-flush-glow: color-mix(in srgb, var(--c, #38bdf8) 76%, var(--card-background-color, #171e29) 24%);
      box-shadow:
        0 1px 0 0 rgba(255, 255, 255, 0.14) inset,
        0 3px 10px 0 rgba(0, 0, 0, 0.15),
        0 0 calc(var(--p, 0) * 11px) color-mix(in srgb, var(--kibble-flush-glow) calc(var(--p, 0) * 48%), transparent);
      transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease, border-color 160ms ease, background 160ms ease;
    }

    .button:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--c, #38bdf8) 62%, transparent);
    }

    .button.holding {
      transform: scale(0.972);
    }

    .button.tense {
      animation: kf-hold-tense 80ms linear infinite;
    }

    .button.completed {
      background: linear-gradient(180deg, #14b8a6, #0d9488);
      border-color: transparent;
      color: #ffffff;
      animation: kf-hold-pop 380ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .button.pending:not(.completed) .icon-slot {
      animation: kf-pending-pulse 1.5s ease-in-out infinite;
    }

    .button:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .button:focus-visible {
      outline: 2px solid var(--kibble-hydro, #0284c7);
      outline-offset: 2px;
    }

    /* Clipped interior holding the vertically draining water column */
    .clip {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      overflow: hidden;
      pointer-events: none;
    }

    /* Water column starts FULL (100% height at rest) and empties DOWNWARD as --p goes 0 -> 1 */
    .water-column {
      position: absolute;
      inset: 0;
      transform-origin: bottom center;
      transform: scaleY(calc(1 - var(--p, 0)));
      background: linear-gradient(
        180deg,
        color-mix(in srgb, var(--c, #38bdf8) 32%, transparent) 0%,
        color-mix(in srgb, var(--c, #38bdf8) 44%, transparent) 55%,
        color-mix(in srgb, var(--c, #38bdf8) 58%, transparent) 100%
      );
      transition: background 180ms ease;
    }

    .button.completed .water-column,
    .button.pending .water-column {
      opacity: 0;
    }

    /* Descending meniscus + animated liquid wave crest riding at top of the remaining water */
    .meniscus {
      position: absolute;
      left: 0;
      right: 0;
      top: calc(var(--p, 0) * 100%);
      height: 3px;
      transform: translateY(-1px);
      background: var(--c, #38bdf8);
      box-shadow: 0 0 10px 1px var(--c, #38bdf8);
      opacity: calc(0.32 + var(--p, 0) * 0.65);
    }

    .wave-crest {
      position: absolute;
      left: -32px;
      right: -32px;
      top: calc(var(--p, 0) * 100% - 7px);
      height: 10px;
      opacity: 0;
      transition: opacity 150ms ease;
    }

    .button.holding .wave-crest {
      opacity: 0.72;
    }

    .button.holding .wave-svg {
      animation: kf-btn-wave 1.15s linear infinite;
    }

    .button.completed .meniscus,
    .button.completed .wave-crest,
    .button.pending .meniscus,
    .button.pending .wave-crest {
      opacity: 0;
    }

    /* Edge shock glow that hugs the rounded tile on each stage crossing & completion */
    .shock {
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      pointer-events: none;
      opacity: 0;
      box-shadow: 0 0 0 0 var(--kibble-flush-glow);
    }

    .shock.pulse {
      animation: kf-shock-stage 420ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    }

    .shock.pulse-complete {
      animation: kf-shock-complete 560ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    }

    .shock.static-glow {
      opacity: 0.7;
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--kibble-flush-glow) 55%, transparent);
    }

    .flash {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      opacity: 0;
      background: rgba(255, 255, 255, 0.55);
    }

    .flash.go {
      animation: kf-flash 380ms ease-out forwards;
    }

    .content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      pointer-events: none;
      text-align: center;
    }

    .icon-slot {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
    }

    .main-label {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.15;
      letter-spacing: -0.01em;
    }

    .sub-label {
      font-size: 11.5px;
      font-weight: 500;
      line-height: 1.15;
      opacity: 0.78;
    }

    @keyframes kf-btn-wave {
      from { transform: translateX(0); }
      to { transform: translateX(24px); }
    }

    @keyframes kf-hold-tense {
      0%, 100% { transform: scale(0.972) translateX(0); }
      25% { transform: scale(0.972) translateX(-1px); }
      75% { transform: scale(0.972) translateX(1px); }
    }

    @keyframes kf-hold-pop {
      0% { transform: scale(0.96); }
      45% { transform: scale(1.025); }
      100% { transform: scale(1); }
    }

    @keyframes kf-shock-stage {
      0% { opacity: 0.75; box-shadow: 0 0 0 0 color-mix(in srgb, var(--kibble-flush-glow) 75%, transparent); }
      100% { opacity: 0; box-shadow: 0 0 12px 7px transparent; }
    }

    @keyframes kf-shock-complete {
      0% { opacity: 0.9; box-shadow: 0 0 0 0 color-mix(in srgb, #14b8a6 80%, transparent); }
      100% { opacity: 0; box-shadow: 0 0 18px 10px transparent; }
    }

    @keyframes kf-flash {
      0% { opacity: 0.62; }
      100% { opacity: 0; }
    }

    @keyframes kf-pending-pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.55; transform: scale(0.92); }
    }

    @media (prefers-reduced-motion: reduce) {
      .button.tense,
      .button.completed,
      .button.holding .wave-svg,
      .button.pending .icon-slot,
      .shock.pulse,
      .shock.pulse-complete,
      .flash.go {
        animation: none !important;
      }
    }
  `;

  private _isReducedMotion(): boolean {
    return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
  }

  private _tierColor(progress: number): string {
    const t = this._config.stageThresholds;
    if (progress >= (t[2] ?? 0.86)) return TIER_COLORS[2];
    if (progress >= (t[1] ?? 0.66)) return TIER_COLORS[1];
    return TIER_COLORS[0];
  }

  private _paintProgress(progress: number): void {
    const btn = this._buttonRef.value;
    if (!btn) return;
    const clamped = Math.max(0, Math.min(1, progress));
    btn.style.setProperty("--p", clamped.toFixed(4));
    btn.style.setProperty("--c", this._tierColor(clamped));
  }

  private _pulseShock(complete: boolean): void {
    const shock = this._shockRef.value;
    if (!shock) return;
    clearTimeout(this._staticGlowTimer);
    shock.classList.remove("pulse", "pulse-complete", "static-glow");
    if (this._reducedMotion) {
      shock.classList.add("static-glow");
      this._staticGlowTimer = window.setTimeout(
        () => shock.classList.remove("static-glow"),
        complete ? STATIC_GLOW_COMPLETE_MS : STATIC_GLOW_MS,
      );
      return;
    }
    void shock.offsetWidth;
    shock.classList.add(complete ? "pulse-complete" : "pulse");
  }

  private _pulseFlash(): void {
    const flash = this._flashRef.value;
    if (!flash || this._reducedMotion) return;
    flash.classList.remove("go");
    void flash.offsetWidth;
    flash.classList.add("go");
  }

  private _startLoop(): void {
    if (this._rafId !== null) return;
    this._lastFrameMs = performance.now();
    const step = (now: number) => {
      const delta = Math.max(0, Math.min(100, now - this._lastFrameMs));
      this._lastFrameMs = now;
      this._holdState = holdTick(this._holdState, delta, this._config);

      const raw = holdProgress(this._holdState, this._config);
      const visual =
        this._holdState.phase === "draining"
          ? this._holdState.releaseProgress * (1 - easeOutCubic(Math.min(1, this._holdState.elapsedMs / this._config.drainMs)))
          : raw;
      this._paintProgress(visual);

      const btn = this._buttonRef.value;
      const crossed = holdNewlyCrossedStages(this._holdState, this._config);
      if (crossed.length > 0) {
        this._holdState = holdMarkStagesFired(this._holdState, crossed);
        fireHaptic("light");
        this._pulseShock(false);
      }

      if (btn) {
        btn.classList.toggle("tense", !this._reducedMotion && holdNearComplete(this._holdState, this._config));
      }

      if (this._holdState.phase === "completed") {
        this._stopLoop();
        this._complete();
        return;
      }

      if (this._holdState.phase === "idle") {
        this._stopLoop();
        this._paintProgress(0);
        btn?.classList.remove("holding", "tense");
        return;
      }

      this._rafId = requestAnimationFrame(step);
    };
    this._rafId = requestAnimationFrame(step);
  }

  private _stopLoop(): void {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  private _press(): void {
    if (this.disabled || this.pending || this._completed) return;
    this._reducedMotion = this._isReducedMotion();
    this._holdState = holdPress();
    this._buttonRef.value?.classList.add("holding");
    this._startLoop();
  }

  private _release(): void {
    if (this._holdState.phase !== "charging") return;
    this._holdState = holdRelease(this._holdState, this._config);
    this._buttonRef.value?.classList.remove("holding", "tense");
    this._startLoop();
  }

  private _complete(): void {
    this._completed = true;
    this._pointerId = null;
    const btn = this._buttonRef.value;
    btn?.classList.remove("holding", "tense");
    btn?.classList.add("completed");
    this._paintProgress(1);
    fireHaptic("success");
    this._pulseShock(true);
    this._pulseFlash();
    this.requestUpdate();

    this.dispatchEvent(new CustomEvent("flush-confirmed", { bubbles: true, composed: true }));

    clearTimeout(this._settleTimer);
    this._settleTimer = window.setTimeout(() => {
      this._completed = false;
      this._holdState = HOLD_IDLE;
      btn?.classList.remove("completed");
      this._paintProgress(0);
      this.requestUpdate();
    }, SETTLE_MS);
  }

  private _onPointerDown(ev: PointerEvent): void {
    if (this.disabled || this.pending || this._completed) return;
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    this._pointerId = ev.pointerId;
    try {
      (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    } catch {
      // Synthetic events without active pointer id.
    }
    this._press();
  }

  private _onPointerUp(ev: PointerEvent): void {
    if (this._pointerId !== null && ev.pointerId !== this._pointerId) return;
    this._pointerId = null;
    this._release();
  }

  private _onKeyDown(ev: KeyboardEvent): void {
    if (ev.repeat) return;
    if (ev.key !== "Enter" && ev.key !== " ") return;
    ev.preventDefault();
    this._press();
  }

  private _onKeyUp(ev: KeyboardEvent): void {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    ev.preventDefault();
    this._release();
  }

  render() {
    const showCheck = this._completed;
    const mainText = showCheck ? "Flushing" : this.label;
    const subText = showCheck ? "Starting…" : this.pending ? "Running…" : this.sublabel;

    return html`
      <div class="wrap">
        <button
          ${ref(this._buttonRef)}
          type="button"
          class=${this.pending ? "button pending" : "button"}
          ?disabled=${this.disabled}
          aria-label=${`${this.label} (${this.sublabel})`}
          @pointerdown=${this._onPointerDown}
          @pointerup=${this._onPointerUp}
          @pointercancel=${this._onPointerUp}
          @lostpointercapture=${this._onPointerUp}
          @keydown=${this._onKeyDown}
          @keyup=${this._onKeyUp}
          @blur=${this._release}
          @contextmenu=${(e: Event) => e.preventDefault()}
        >
          <span class="clip" aria-hidden="true">
            <span class="water-column"></span>
            <span class="wave-crest">
              <svg class="wave-svg" width="100%" height="10" viewBox="0 0 120 10" preserveAspectRatio="none">
                <path
                  d="M0,5 Q6,1 12,5 T24,5 T36,5 T48,5 T60,5 T72,5 T84,5 T96,5 T108,5 T120,5 L120,10 L0,10 Z"
                  fill="var(--c, #38bdf8)"
                  opacity="0.55"
                />
              </svg>
            </span>
            <span class="meniscus"></span>
            <span ${ref(this._flashRef)} class="flash"></span>
          </span>
          <span ${ref(this._shockRef)} class="shock" aria-hidden="true"></span>
          <span class="content">
            <span class="icon-slot">${showCheck ? ICON_CHECK : ICON_DROP}</span>
            <span class="main-label">${mainText}</span>
            ${subText ? html`<span class="sub-label">${subText}</span>` : nothing}
          </span>
        </button>
      </div>
    `;
  }
}

if (!customElements.get("kibble-flush-button")) {
  customElements.define("kibble-flush-button", KibbleFlushButton);
}
