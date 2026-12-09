/** The one way into the review queue, the same control on every Kibble card: a "Check photos"
 * button with the number of photos still waiting for an answer. It owns the queue dialog too, so
 * a card only places this element.
 *
 * It also joins the answer outbox as soon as it has a `hass`, which is what delivers answers an
 * earlier visit to the page left unsent, even if nobody opens the queue.
 *
 * `variant="bar"` is the full-width row for a card body; `variant="chip"` is the small pill for
 * the live video, shown only while something is waiting.
 *
 * The bar also carries a quiet second row, "Double-check", under the main one: it opens the same
 * screen on the answers Kibble doubts, and shows only while there are some. The video chip stays
 * the one thing on the picture, so it has no such row.
 */

import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import type { CatSummary, HomeAssistant } from "../types";
import type { ImageUrlCache } from "../lib/image-cache";
import type { TimelineDeviceMode } from "../lib/timeline";
import { mdiIcon } from "../lib/mdi-icons";
import { onReviewChange } from "../lib/review-bus";
import { loadDoubtsLeft, loadPhotosLeft } from "../lib/review-source";
import { doubtCountLabel } from "../lib/double-check";
import { answerOutbox, type EntryOutbox } from "../lib/answer-sync";
import { countOf } from "../lib/format-count";
import "./kibble-review-queue";
import type { KibbleReviewQueue } from "./kibble-review-queue";

export class KibbleReviewEntry extends LitElement {
  static properties = {
    hass: { attribute: false },
    entryId: { type: String },
    deviceMode: { type: String },
    cats: { attribute: false },
    cache: { attribute: false },
    variant: { type: String, reflect: true },
    revision: { attribute: false },
    _remaining: { state: true },
    _doubts: { state: true },
  };

  declare hass: HomeAssistant | undefined;
  declare entryId: string | undefined;
  declare deviceMode: TimelineDeviceMode;
  declare cats: CatSummary[];
  declare cache: ImageUrlCache | undefined;
  declare variant: "bar" | "chip";
  /** Any value that changes when the host card's own data changes (a live push, a refresh):
   * the count is read again whenever it does. */
  declare revision: unknown;

  private _remaining: number | null = null;
  private _doubts: number | null = null;
  private _countedEntry: string | undefined;
  private _generation = 0;
  private _stopListening: (() => void) | null = null;
  private _outbox: EntryOutbox | null = null;
  private _unsubscribeOutbox: (() => void) | null = null;

  constructor() {
    super();
    this.deviceMode = "feeder";
    this.cats = [];
    this.variant = "bar";
  }

  /** Opens the queue, or the double-check screen. */
  open(list: "photos" | "doubts" = "photos"): void {
    this.renderRoot.querySelector<KibbleReviewQueue>(`kibble-review-queue[mode="${list}"]`)?.show();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._stopListening = onReviewChange(
      () => this.entryId,
      () => this._loadCount(),
    );
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopListening?.();
    this._stopListening = null;
    this._unsubscribeOutbox?.();
    this._unsubscribeOutbox = null;
    this._outbox = null;
    this._generation++;
  }

  protected willUpdate(changed: PropertyValues): void {
    const { hass, entryId } = this;
    // Joining the outbox is what replays answers an earlier visit to the page left unsent.
    if (hass && entryId) this._joinOutbox(answerOutbox(hass, entryId));
    const ready = Boolean(hass?.callWS && entryId);
    if (ready && (entryId !== this._countedEntry || changed.has("revision"))) this._loadCount();
  }

  private _joinOutbox(outbox: EntryOutbox): void {
    if (outbox === this._outbox) return;
    this._unsubscribeOutbox?.();
    this._outbox = outbox;
    this._unsubscribeOutbox = outbox.subscribe(() => this.requestUpdate());
  }

  private _loadCount = (): void => {
    const callWS = this.hass?.callWS;
    const entryId = this.entryId;
    if (!callWS || !entryId) return;
    this._countedEntry = entryId;
    const generation = ++this._generation;
    loadPhotosLeft(callWS, entryId).then(
      (remaining) => {
        if (generation === this._generation) this._remaining = remaining;
      },
      () => {}, // the button still opens the queue; the number keeps its last value
    );
    if (this.variant === "chip") return;
    loadDoubtsLeft(callWS, entryId).then(
      (remaining) => {
        if (generation === this._generation) this._doubts = remaining;
      },
      () => {}, // an older Kibble has no such list: the row simply stays away
    );
  };

  /** Photos still waiting for an answer: Kibble's count, less answers this device has not sent yet. */
  private _waitingCount(): number {
    const unsent = [...(this._outbox?.pendingReviewLabels().values() ?? [])].filter((label) => label !== "follow").length;
    return Math.max(0, (this._remaining ?? 0) - unsent);
  }

  /** Answers Kibble doubts that are still to be looked at: its count, less the ones this device
   * has said something about but not sent yet. */
  private _doubtCount(): number {
    return Math.max(0, (this._doubts ?? 0) - (this._outbox?.pendingDoubtLabels().size ?? 0));
  }

  render() {
    const count = this._waitingCount();
    const label = count > 0 ? `Check photos, ${countOf(count, "photo", "photos")} waiting` : "Check photos";
    const doubts = this.variant === "chip" ? 0 : this._doubtCount();
    return html`
      ${this.variant === "chip"
        ? count > 0
          ? html`<button type="button" class="chip" aria-label=${label} @click=${() => this.open()}>${mdiIcon("helpCircle")}<span>${count} to check</span></button>`
          : nothing
        : html`<button type="button" class="bar" aria-label=${label} @click=${() => this.open()}>
            <span class="bar-glyph">${mdiIcon("helpCircle")}</span>
            <span class="bar-label">Check photos</span>
            ${count > 0 ? html`<span class="badge">${count}</span>` : nothing}
            <span class="bar-chevron">${mdiIcon("chevronRight")}</span>
          </button>`}
      ${doubts > 0
        ? html`<button type="button" class="sub" aria-label=${`Double-check, ${doubtCountLabel(doubts)}`} @click=${() => this.open("doubts")}>
            <span class="bar-glyph">${mdiIcon("check")}</span>
            <span class="bar-label">Double-check</span>
            <span class="sub-count">${doubts}</span>
            <span class="bar-chevron">${mdiIcon("chevronRight")}</span>
          </button>`
        : nothing}
      <kibble-review-queue mode="photos" .deviceMode=${this.deviceMode} .hass=${this.hass} .entryId=${this.entryId} .cats=${this.cats} .cache=${this.cache} @review-closed=${this._loadCount}></kibble-review-queue>
      ${this.variant === "chip"
        ? nothing
        : html`<kibble-review-queue mode="doubts" .deviceMode=${this.deviceMode} .hass=${this.hass} .entryId=${this.entryId} .cats=${this.cats} .cache=${this.cache} @review-closed=${this._loadCount}></kibble-review-queue>`}
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    :host([variant="chip"]) {
      display: contents;
    }
    button {
      font: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition: transform 90ms ease-out;
    }
    button:active {
      transform: scale(0.97);
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .bar {
      width: 100%;
      min-height: 48px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 8px 8px 12px;
      border: 0;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      color: var(--primary-text-color);
      font-size: 14px;
      text-align: left;
    }
    .bar-glyph {
      display: flex;
      font-size: 24px;
      color: var(--secondary-text-color);
    }
    .bar-label {
      flex: 1;
      min-width: 0;
      font-weight: 500;
    }
    .badge {
      min-width: 24px;
      box-sizing: border-box;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      font-size: 12px;
      font-weight: 500;
      line-height: 20px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
    .bar-chevron {
      display: flex;
      font-size: 24px;
      color: var(--secondary-text-color);
    }
    /* The quiet second row: no fill, smaller, a plain number, so the main row stays the one to tap. */
    .sub {
      width: 100%;
      min-height: 44px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 2px;
      padding: 4px 8px 4px 12px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--secondary-text-color);
      font-size: 13px;
      text-align: left;
    }
    .sub .bar-glyph {
      font-size: 20px;
    }
    .sub .bar-label {
      font-weight: 400;
    }
    .sub-count {
      font-variant-numeric: tabular-nums;
    }
    .chip {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px 6px 8px;
      border: 0;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font-size: inherit;
      font-weight: 500;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .chip svg {
      font-size: 18px;
    }
    /* The pill is small on the video; this keeps its tap target at 44px. */
    .chip::after {
      content: "";
      position: absolute;
      inset: -8px -4px;
    }
    @media (prefers-reduced-motion: reduce) {
      button {
        transition: none;
      }
      button:active {
        transform: none;
      }
    }
  `;
}

customElements.define("kibble-review-entry", KibbleReviewEntry);

declare global {
  interface HTMLElementTagNameMap {
    "kibble-review-entry": KibbleReviewEntry;
  }
}
