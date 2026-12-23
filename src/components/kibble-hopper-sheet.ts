/** The hopper sheet: opened by tapping a hopper chip on the bowl (`kibble-bowl.ts`'s
 * `hopper-detail-requested` event), it shows each hopper's state and takes the one thing only a
 * person can tell the feeder: how full that hopper is now. The feeder counts portions from there
 * (`kibble.set_hopper_level`, kibble docs/37-hopper-level.md). Same controlled-overlay contract
 * as every dialog in this repo: the parent owns `open`, this only ever asks to close
 * (`close-requested`).
 */

import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { hopperViews, hopperAriaLabel, hopperDisplayName, foodForHopper, type HopperLevel, type HopperRemaining, type HopperView } from "../lib/hopper-status";
import { hopperTank, TANK_STYLES } from "../lib/hopper-glyph";
import { fireHaptic } from "../lib/haptics";
import { mdiIcon } from "../lib/mdi-icons";
import type { HomeAssistant } from "../types";
import type { KibbleEntities } from "../lib/resolve-entities";

/** How long a saved level keeps its check mark -- long enough to notice, short enough that a
 * second, deliberate tap isn't blocked. */
const CONFIRM_MS = 1100;

/** The levels a person can read off a hopper at a glance. */
const LEVELS = [
  { percent: 0, label: "Empty", name: "empty" },
  { percent: 25, label: "\u00bc", name: "a quarter full" },
  { percent: 50, label: "\u00bd", name: "half full" },
  { percent: 75, label: "\u00be", name: "three quarters full" },
  { percent: 100, label: "Full", name: "full" },
] as const;

/** One tap on a level: which hopper row, and which level. */
interface LevelTap {
  index: HopperView["index"];
  percent: number;
}

export class KibbleHopperSheet extends LitElement {
  static properties = {
    hass: { attribute: false },
    entities: { attribute: false },
    open: { type: Boolean, reflect: true },
    hopperLevel1: { attribute: false },
    hopperLevel2: { attribute: false },
    hopperRemaining1: { attribute: false },
    hopperRemaining2: { attribute: false },
    singleHopper: { type: Boolean },
    food1: { type: String },
    food2: { type: String },
    _confirmed: { state: true },
    _failed: { state: true },
  };

  declare hass: HomeAssistant;
  declare entities: KibbleEntities | undefined;
  declare open: boolean;
  declare hopperLevel1: HopperLevel | null;
  declare hopperLevel2: HopperLevel | null;
  declare hopperRemaining1: HopperRemaining | null;
  declare hopperRemaining2: HopperRemaining | null;
  declare singleHopper: boolean;
  /** The operator's own name for each hopper's food (dual mode only) -- `null` when unnamed. */
  declare food1: string | null;
  declare food2: string | null;
  declare _confirmed: LevelTap | null;
  declare _failed: boolean;

  private _closeButtonRef = createRef<HTMLButtonElement>();
  private _confirmTimer: number | undefined;

  private _keydownHandler = (event: KeyboardEvent): void => {
    if (event.key === "Escape" && this.open) this._close();
  };

  constructor() {
    super();
    this.open = false;
    this.hopperLevel1 = null;
    this.hopperLevel2 = null;
    this.hopperRemaining1 = null;
    this.hopperRemaining2 = null;
    this.singleHopper = false;
    this.food1 = null;
    this.food2 = null;
    this._confirmed = null;
    this._failed = false;
  }

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this._keydownHandler);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._keydownHandler);
    clearTimeout(this._confirmTimer);
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("open") && this.open) {
      clearTimeout(this._confirmTimer);
      this._confirmed = null;
      this._failed = false;
      this._closeButtonRef.value?.focus();
    }
  }

  private _close = (): void => {
    this.dispatchEvent(new CustomEvent("close-requested", { bubbles: true, composed: true }));
  };

  private async _setLevel(tap: LevelTap): Promise<void> {
    clearTimeout(this._confirmTimer);
    this._confirmed = null;
    this._failed = false;
    try {
      await this.hass.callService("kibble", "set_hopper_level", {
        device_id: this.entities!.deviceId,
        hopper: tap.index === null ? "both" : String(tap.index),
        percent: tap.percent,
      });
    } catch {
      this._failed = true;
      return;
    }
    this._confirmed = tap;
    fireHaptic("success");
    this._confirmTimer = window.setTimeout(() => (this._confirmed = null), CONFIRM_MS);
  }

  render() {
    if (!this.open) return nothing;
    const hoppers = hopperViews(this.singleHopper, this.hopperLevel1, this.hopperLevel2, this.hopperRemaining1, this.hopperRemaining2);
    // The `remaining` sensors exist only on a feeder that counts, so they are also what says it
    // takes a level.
    const counts = Boolean(this.entities?.hopperRemaining1 || this.entities?.hopperRemaining2);

    return html`
      <div class="backdrop" @click=${this._close} role="dialog" aria-modal="true" aria-label=${this.singleHopper ? "Hopper" : "Hoppers"}>
        <div class="sheet" @click=${(event: Event) => event.stopPropagation()}>
          <header>
            <span>${this.singleHopper ? "Hopper" : "Hoppers"}</span>
            <button type="button" class="icon-button" ${ref(this._closeButtonRef)} @click=${this._close} aria-label="Close">${mdiIcon("close")}</button>
          </header>
          <div class="body">
            ${counts ? html`<p class="hint">After a refill, tap how full it is now. The feeder counts portions from there.</p>` : nothing}
            ${hoppers.map((view) => this._renderRow(view, foodForHopper(view.index, this.food1, this.food2), counts))}
            ${this._failed ? html`<p class="error" role="alert">That was not saved. The feeder did not answer.</p>` : nothing}
            ${counts
              ? html`<p class="hint">
                  Tap Empty when ${this.singleHopper ? "it" : "a side"} runs out: that teaches the feeder how much
                  ${this.singleHopper ? "it" : "that side"} really holds.
                </p>`
              : nothing}
          </div>
        </div>
      </div>
    `;
  }

  private _renderRow(view: HopperView, food: string | null, counts: boolean) {
    const name = hopperDisplayName(view, food);
    return html`
      <div class="hopper-row" data-tone=${view.tone} aria-label=${hopperAriaLabel(view, food)}>
        <span class="hopper-row-glyph">${hopperTank(view)}</span>
        <div class="hopper-row-text">
          <span class="hopper-row-name">${name}</span>
          <span class="hopper-row-word">${view.tone === "unknown" ? "Level unknown" : view.headline}</span>
          ${view.detail ? html`<span class="hopper-row-detail">${view.detail}</span>` : nothing}
        </div>
        ${counts
          ? html`<div class="levels" role="group" aria-label="How full is ${name} now?">${LEVELS.map((level) => this._renderLevel(view.index, name, level))}</div>`
          : nothing}
      </div>
    `;
  }

  private _renderLevel(index: HopperView["index"], hopper: string, level: (typeof LEVELS)[number]) {
    const confirmed = this._confirmed?.index === index && this._confirmed.percent === level.percent;
    return html`
      <button
        type="button"
        class="level ${confirmed ? "confirmed" : ""}"
        aria-label=${confirmed ? "Saved" : `${hopper} is ${level.name}`}
        @click=${() => this._setLevel({ index, percent: level.percent })}
      >
        ${confirmed ? html`<span class="level-check">${mdiIcon("check")}</span>` : level.label}
      </button>
    `;
  }

  static styles = css`
    :host {
      display: contents;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 1000;
      box-sizing: border-box;
    }
    @media (min-width: 480px) {
      .backdrop {
        align-items: center;
        padding: 24px;
      }
    }
    .sheet {
      width: 100%;
      max-width: 400px;
      max-height: 92vh;
      overflow-y: auto;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      border-radius: 16px 16px 0 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
    }
    @media (min-width: 480px) {
      .sheet {
        border-radius: 16px;
      }
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color);
      font-size: 16px;
      font-weight: 600;
      position: sticky;
      top: 0;
      background: inherit;
    }
    .icon-button {
      background: none;
      border: none;
      color: var(--primary-text-color);
      cursor: pointer;
      min-width: 44px;
      min-height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }
    .body {
      padding: 4px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .hopper-row {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: 12px 14px;
      padding: 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }
    .tank {
      display: block;
      width: 30px;
      height: 40px;
      overflow: visible;
      flex: none;
    }
    ${unsafeCSS(TANK_STYLES)}
    .hopper-row-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }
    .hopper-row-name {
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color);
      /* A food name can run longer than "Hopper N" ever does -- .hopper-row-text above is
         already min-width: 0, the enabler this ellipsis needs inside the flex row. */
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .hopper-row-word {
      font-size: 15px;
      font-weight: 700;
    }
    .hopper-row[data-tone="low"] .hopper-row-word {
      color: var(--kibble-amber-dark);
    }
    .hopper-row[data-tone="empty"] .hopper-row-word {
      color: var(--error-color, #db4437);
    }
    .hopper-row-detail {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    /* One tap says how full this hopper is; the whole row is the target, so five levels stay
       comfortable on a narrow phone. */
    .levels {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
    }
    .level {
      min-height: 44px;
      padding: 0;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.12s ease;
    }
    .level:active {
      transform: scale(0.96);
    }
    .level.confirmed {
      border-color: transparent;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
      animation: hopper-level-pulse 700ms ease-out;
    }
    .level-check {
      display: inline-flex;
      font-size: 18px;
      animation: hopper-check-in 260ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .hint,
    .error {
      margin: 2px 0 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .error {
      color: var(--error-color, #db4437);
    }
    @media (prefers-reduced-motion: reduce) {
      .level.confirmed,
      .level-check {
        animation: none;
      }
    }
    @keyframes hopper-level-pulse {
      from {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--kibble-feed, #43a96a) 55%, transparent);
      }
      to {
        box-shadow: 0 0 0 12px color-mix(in srgb, var(--kibble-feed, #43a96a) 0%, transparent);
      }
    }
    @keyframes hopper-check-in {
      from {
        transform: scale(0.3);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }
  `;
}

customElements.define("kibble-hopper-sheet", KibbleHopperSheet);

declare global {
  interface HTMLElementTagNameMap {
    "kibble-hopper-sheet": KibbleHopperSheet;
  }
}
