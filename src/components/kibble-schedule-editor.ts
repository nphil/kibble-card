/** The schedule editor, for both hopper modes. One row per feed in clock order (time, amount, an
 * on/paused switch); tapping a row opens its form in place (time, amount, save, remove, skip);
 * "Add feed" opens the same form empty. With the divider in each feed keeps a pair of amounts,
 * one stepper per hopper, so "kibble only" is possible; with the divider out (`singleHopper`)
 * there is one bin and one portions stepper, written to hopper 1 with hopper 2 at zero -- the
 * split the feeder serves exactly once -- and every row reads "3 portions".
 *
 * The form is inline rather than a sheet on purpose: the card's container is a layout-contained
 * box, which would trap a `position: fixed` overlay inside the card instead of the viewport.
 *
 * Writes use the integration's own services (`kibble.schedule_add`, `schedule_set` for edits so
 * an entry keeps its id, `schedule_remove`, `schedule_set_enabled`, `schedule_skip`); what each
 * one is sent is built by `lib/schedule.ts`. A rejected call is shown in an error line, never
 * swallowed, and the list itself only ever shows what the schedule sensor reports -- no
 * optimistic copy to drift.
 */

import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { fireHaptic } from "../lib/haptics";
import { mdiIcon } from "../lib/mdi-icons";
import {
  MAX_SCHEDULE_PORTIONS,
  NEW_DRAFT,
  draftFromEntry,
  draftProblem,
  draftWithAmount,
  entryAmountsLabel,
  firstSkippableFeed,
  formatClock,
  hopperLabel,
  initialSkipDraft,
  scheduleAddData,
  scheduleSetEntries,
  serviceErrorMessage,
  singleAmountName,
  skipAvailability,
  skipCancelData,
  skipDraftCount,
  skipDraftProblem,
  skipLeft,
  skipRequestData,
  skipRowLabel,
  skipSentence,
  sortScheduleEntries,
  switchSkipMode,
  untilBounds,
  type SkipDraft,
  type ScheduleDraft,
  type ScheduleEntry,
} from "../lib/schedule";
import type { HomeAssistant } from "../types";
import "./kibble-stepper";

/** `"new"` is the Add feed form; any other string is the id of the entry being edited. */
type EditTarget = "new" | string;

export class KibbleScheduleEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    entries: { attribute: false },
    deviceId: { type: String },
    /** The hopper divider is out: one bin, one amount. */
    singleHopper: { type: Boolean },
    food1: { type: String },
    food2: { type: String },
    _target: { state: true },
    _draft: { state: true },
    _confirmRemove: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _toggling: { state: true },
    _skipDraft: { state: true },
    _skipError: { state: true },
  };

  declare hass: HomeAssistant;
  declare entries: ScheduleEntry[];
  declare deviceId: string | undefined;
  declare singleHopper: boolean;
  /** The operator's name for each hopper's food -- `null` while unnamed. */
  declare food1: string | null;
  declare food2: string | null;
  declare _target: EditTarget | null;
  declare _draft: ScheduleDraft;
  declare _confirmRemove: boolean;
  declare _busy: boolean;
  declare _error: string | null;
  /** Entry ids whose on/paused switch has a call in flight. */
  declare _toggling: ReadonlySet<string>;
  /** The skip block of the open form: how many feeds, or until which date. */
  declare _skipDraft: SkipDraft;
  /** Why the last skip or cancel from inside the form failed; shown in the skip block itself,
   * where the person is looking, rather than at the top of the list. */
  declare _skipError: string | null;

  constructor() {
    super();
    this.entries = [];
    this.singleHopper = false;
    this.food1 = null;
    this.food2 = null;
    this._target = null;
    this._draft = { ...NEW_DRAFT };
    this._confirmRemove = false;
    this._busy = false;
    this._error = null;
    this._toggling = new Set();
    this._skipDraft = { mode: "count", count: 1, until: "" };
    this._skipError = null;
  }

  protected willUpdate(changed: PropertyValues): void {
    // The entry being edited vanished (removed from elsewhere): there is nothing left to edit.
    if (changed.has("entries") && this._target !== null && this._target !== "new" && !this.entries.some((entry) => entry.id === this._target)) {
      this._closeForm();
    }
  }

  render() {
    const sorted = sortScheduleEntries(this.entries);
    return html`
      ${this._error ? html`<p class="error" role="alert">${this._error}</p>` : nothing}
      ${sorted.length === 0 && this._target !== "new" ? html`<p class="empty">No feeds scheduled</p>` : nothing}
      <ul class="entries">
        ${sorted.map((entry) => html`<li>${this._target === entry.id ? this._renderForm(entry) : this._renderRow(entry)}</li>`)}
      </ul>
      ${this._target === "new"
        ? html`<div class="form-slot">${this._renderForm(null)}</div>`
        : html`
            <button type="button" class="add" ?disabled=${this._busy || !this.deviceId} @click=${this._openNew}>
              <span class="add-icon">${mdiIcon("plus")}</span><span>Add feed</span>
            </button>
          `}
    `;
  }

  private _locale(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _renderRow(entry: ScheduleEntry) {
    const skipCount = entry.enabled ? skipLeft(entry) : 0;
    const label = `${formatClock(entry.time)}, ${entryAmountsLabel(entry, this.singleHopper, this.food1, this.food2)}, ${entry.enabled ? "on" : "paused"}${skipCount > 0 ? `, skipping the next ${skipCount}` : ""}`;
    return html`
      <div class="row ${entry.enabled ? "" : "paused"}">
        <button type="button" class="row-main ${this.singleHopper ? "single" : ""}" aria-label="Edit feed: ${label}" ?disabled=${this._busy} @click=${() => this._openEdit(entry)}>
          <span class="time">${formatClock(entry.time)}</span>
          ${this.singleHopper
            ? this._renderSingleAmount(entry)
            : html`${this._renderAmount(hopperLabel(1, this.food1), entry.amount_l)} ${this._renderAmount(hopperLabel(2, this.food2), entry.amount_r)}`}
        </button>
        <button
          type="button"
          class="switch ${entry.enabled ? "on" : ""}"
          role="switch"
          aria-checked=${entry.enabled}
          aria-label="${formatClock(entry.time)} feed ${entry.enabled ? "on" : "paused"}"
          ?disabled=${this._busy || this._toggling.has(entry.id)}
          @click=${() => this._toggle(entry)}
        >
          <span class="track"><span class="thumb"></span></span>
          <span class="switch-word">${entry.enabled ? "On" : "Paused"}</span>
        </button>
      </div>
      ${this._renderSkipLine(entry)}
    `;
  }

  /** The line under a row whose feed is being skipped: what is skipped, when feeding carries on,
   * and one tap to undo it. Nothing for a feed that is not skipping. */
  private _renderSkipLine(entry: ScheduleEntry) {
    const info = skipRowLabel(entry, new Date(), this._locale());
    if (!info) return nothing;
    return html`
      <div class="skip-line">
        <span class="skip-line-icon">${mdiIcon("calendarArrowRight")}</span>
        <span class="skip-line-text">
          <span class="skip-line-title">${info.title}</span>
          ${info.detail ? html`<span class="skip-line-detail">${info.detail}</span>` : nothing}
        </span>
        <button
          type="button"
          class="link-btn"
          aria-label="Cancel the skip for the ${formatClock(entry.time)} feed"
          ?disabled=${this._busy || this._toggling.has(entry.id)}
          @click=${() => void this._cancelSkip(entry, false)}
        >
          Cancel skip
        </button>
      </div>
    `;
  }

  private _renderAmount(name: string, amount: number) {
    return html`
      <span class="amount ${amount === 0 ? "zero" : ""}">
        <span class="amount-name">${name}</span>
        <span class="amount-value">${amount}</span>
      </span>
    `;
  }

  /** The one bin's amount: "3 portions", headed by the food's name once hopper 1 has one. */
  private _renderSingleAmount(entry: ScheduleEntry) {
    const name = this.food1?.trim();
    return html`
      <span class="amount">
        ${name ? html`<span class="amount-name">${name}</span>` : nothing}
        <span class="amount-value">${entryAmountsLabel(entry, true)}</span>
      </span>
    `;
  }

  private _renderForm(entry: ScheduleEntry | null) {
    if (entry && this._confirmRemove) return this._renderRemoveConfirm(entry);
    const draft = this._draft;
    const problem = draftProblem(draft);
    const name1 = this.singleHopper ? singleAmountName(this.food1) : hopperLabel(1, this.food1);
    const name2 = hopperLabel(2, this.food2);
    return html`
      <form class="form" @submit=${this._onSubmit} novalidate>
        <h3>${entry ? "Edit feed" : "Add feed"}</h3>
        <label class="field">
          <span class="field-label">Time</span>
          <input type="time" step="60" required .value=${draft.time} ?disabled=${this._busy} @input=${this._onTimeInput} />
        </label>
        ${this.singleHopper
          ? html`
              <div class="field">
                <span class="field-label">${name1}</span>
                <kibble-stepper
                  .value=${draft.amount_l}
                  .min=${1}
                  .max=${MAX_SCHEDULE_PORTIONS}
                  aria-label="${name1}"
                  ?disabled=${this._busy}
                  @value-selected=${(event: CustomEvent<{ value: number }>) => this._setAmount("amount_l", event)}
                ></kibble-stepper>
              </div>
            `
          : html`
              <div class="field">
                <span class="field-label">${name1}</span>
                <kibble-stepper
                  .value=${draft.amount_l}
                  .min=${0}
                  .max=${MAX_SCHEDULE_PORTIONS}
                  aria-label="${name1} portions"
                  ?disabled=${this._busy}
                  @value-selected=${(event: CustomEvent<{ value: number }>) => this._setAmount("amount_l", event)}
                ></kibble-stepper>
              </div>
              <div class="field">
                <span class="field-label">${name2}</span>
                <kibble-stepper
                  .value=${draft.amount_r}
                  .min=${0}
                  .max=${MAX_SCHEDULE_PORTIONS}
                  aria-label="${name2} portions"
                  ?disabled=${this._busy}
                  @value-selected=${(event: CustomEvent<{ value: number }>) => this._setAmount("amount_r", event)}
                ></kibble-stepper>
              </div>
            `}
        ${problem ? html`<p class="hint" role="status">${problem}</p>` : nothing}
        <div class="actions">
          ${entry
            ? html`<button type="button" class="btn danger-text" ?disabled=${this._busy} @click=${() => (this._confirmRemove = true)}>
                <span class="btn-icon">${mdiIcon("deleteOutline")}</span><span>Remove</span>
              </button>`
            : nothing}
          <span class="spacer"></span>
          <button type="button" class="btn" ?disabled=${this._busy} @click=${this._closeForm}>Cancel</button>
          <button type="submit" class="btn primary" ?disabled=${this._busy || problem !== null}>${this._busy ? "Saving…" : "Save"}</button>
        </div>
        ${entry ? this._renderSkip(entry) : nothing}
      </form>
    `;
  }

  /** The form's skip block. It is its own section with its own button because a skip is not part
   * of "save this time and these amounts": it takes effect the moment it is applied. A feed that
   * cannot be skipped says why instead of showing controls that would fail. */
  private _renderSkip(entry: ScheduleEntry) {
    const availability = skipAvailability(entry);
    return html`
      <section class="skip" aria-labelledby="skip-heading">
        <h4 id="skip-heading">Skip feeds</h4>
        ${availability.kind === "ready"
          ? this._renderSkipControls(entry, availability.max)
          : availability.kind === "paused"
            ? html`<p class="skip-intro">This feed is paused, so it stays off until you turn it on. Turn it on from the list to skip just the next few instead.</p>`
            : html`<p class="skip-intro">Skipping needs newer Kibble and feeder software. Update both to use it.</p>`}
      </section>
    `;
  }

  private _renderSkipControls(entry: ScheduleEntry, max: number) {
    const now = new Date();
    const locale = this._locale();
    const draft = this._skipDraft;
    const first = firstSkippableFeed(entry, now);
    const running = skipLeft(entry);
    const count = skipDraftCount(draft, first, max);
    const problem = skipDraftProblem(draft, first, max);
    const unchanged = running > 0 && count === running;
    const bounds = untilBounds(first, max);
    const resume = entry.next_fire ? new Date(entry.next_fire) : null;
    const applyLabel = this._busy ? "Skipping…" : running > 0 ? "Update skip" : count === null ? "Skip feeds" : count === 1 ? "Skip 1 feed" : `Skip ${count} feeds`;
    const option = (mode: SkipDraft["mode"], text: string) => html`
      <label class="seg ${draft.mode === mode ? "on" : ""}">
        <input
          type="radio"
          name="skip-mode"
          .checked=${draft.mode === mode}
          ?disabled=${this._busy}
          @change=${() => (this._skipDraft = switchSkipMode(this._skipDraft, mode, first, max))}
        />
        <span>${text}</span>
      </label>
    `;
    return html`
      ${running > 0
        ? html`
            <div class="skip-active" role="status">
              <span class="skip-active-icon">${mdiIcon("calendarArrowRight")}</span>
              <div class="skip-active-text">
                <strong>${skipRowLabel(entry, now, locale)?.title}</strong>
                <span>${skipSentence(first, running, now, locale, resume)}</span>
              </div>
            </div>
          `
        : html`<p class="skip-intro">Leave out the next few of this feed, then it carries on by itself. To keep it off until you decide, use the On or Paused switch instead.</p>`}
      <div class="segmented" role="radiogroup" aria-label="Choose what to skip by">${option("count", "Next feeds")}${option("until", "Until a date")}</div>
      ${draft.mode === "count"
        ? html`
            <div class="field">
              <span class="field-label">Feeds to skip</span>
              <kibble-stepper
                unit="feeds"
                .value=${draft.count}
                .min=${1}
                .max=${max}
                aria-label="Feeds to skip"
                ?disabled=${this._busy}
                @value-selected=${(event: CustomEvent<{ value: number }>) => {
                  event.stopPropagation();
                  this._skipDraft = { ...this._skipDraft, count: event.detail.value };
                }}
              ></kibble-stepper>
            </div>
          `
        : html`
            <label class="field">
              <span class="field-label">Feeding starts again on</span>
              <input
                type="date"
                required
                min=${bounds.min}
                max=${bounds.max}
                .value=${draft.until}
                ?disabled=${this._busy}
                @input=${(event: Event) => (this._skipDraft = { ...this._skipDraft, until: (event.target as HTMLInputElement).value })}
              />
            </label>
          `}
      ${problem
        ? html`<p class="hint" role="status">${problem}</p>`
        : unchanged || count === null
          ? nothing
          : html`<p class="skip-preview" role="status">${skipSentence(first, count, now, locale)}</p>`}
      ${this._skipError ? html`<p class="error" role="alert">${this._skipError}</p>` : nothing}
      <div class="actions">
        ${running > 0
          ? html`<button type="button" class="btn" ?disabled=${this._busy} @click=${() => void this._cancelSkip(entry, true)}>Cancel skip</button>`
          : nothing}
        <span class="spacer"></span>
        <button type="button" class="btn" ?disabled=${this._busy || problem !== null || unchanged} @click=${() => void this._applySkip(entry)}>
          <span class="btn-icon">${mdiIcon("calendarArrowRight")}</span><span>${applyLabel}</span>
        </button>
      </div>
    `;
  }

  private _renderRemoveConfirm(entry: ScheduleEntry) {
    return html`
      <div class="form" role="alertdialog" aria-label="Remove this feed?">
        <h3>Remove the ${formatClock(entry.time)} feed?</h3>
        <p class="confirm-text">
          ${entryAmountsLabel(entry, this.singleHopper, this.food1, this.food2)} will no longer be given at that time. This cannot be undone.
        </p>
        <div class="actions">
          <span class="spacer"></span>
          <button type="button" class="btn" ?disabled=${this._busy} @click=${() => (this._confirmRemove = false)}>Keep</button>
          <button type="button" class="btn danger" ?disabled=${this._busy} @click=${() => this._remove(entry)}>
            ${this._busy ? "Removing…" : "Remove feed"}
          </button>
        </div>
      </div>
    `;
  }

  private _openNew = (): void => {
    this._error = null;
    this._confirmRemove = false;
    this._draft = { ...NEW_DRAFT };
    this._target = "new";
  };

  private _openEdit(entry: ScheduleEntry): void {
    this._error = null;
    this._confirmRemove = false;
    this._draft = draftFromEntry(entry, this.singleHopper);
    this._skipDraft = initialSkipDraft(entry, new Date());
    this._skipError = null;
    this._target = entry.id;
  }

  private _closeForm = (): void => {
    this._target = null;
    this._confirmRemove = false;
  };

  private _onTimeInput = (event: Event): void => {
    this._draft = { ...this._draft, time: (event.target as HTMLInputElement).value };
  };

  private _setAmount(side: "amount_l" | "amount_r", event: CustomEvent<{ value: number }>): void {
    event.stopPropagation();
    this._draft = draftWithAmount(this._draft, side, event.detail.value, this.singleHopper);
  }

  private _onSubmit = (event: Event): void => {
    event.preventDefault();
    void this._save();
  };

  /** Runs one write: marks the editor busy, clears the previous error, and on a rejection shows
   * why. Resolves `true` only when Home Assistant accepted the call. */
  private async _run(failure: string, call: () => Promise<unknown>): Promise<boolean> {
    this._error = null;
    this._busy = true;
    try {
      await call();
      return true;
    } catch (error) {
      this._error = `${failure}: ${serviceErrorMessage(error)}`;
      return false;
    } finally {
      this._busy = false;
    }
  }

  private async _save(): Promise<void> {
    const target = this._target;
    if (target === null || draftProblem(this._draft) !== null) return;
    const deviceId = this.deviceId;
    if (!deviceId) {
      this._error = "Could not save the feed: the feeder was not found";
      return;
    }
    const draft = this._draft;
    const saved = await this._run("Could not save the feed", () =>
      target === "new"
        ? this.hass.callService("kibble", "schedule_add", scheduleAddData(deviceId, draft))
        : this.hass.callService("kibble", "schedule_set", { device_id: deviceId, entries: scheduleSetEntries(this.entries, target, draft) }),
    );
    if (saved) {
      fireHaptic("success");
      this._closeForm();
    }
  }

  private async _remove(entry: ScheduleEntry): Promise<void> {
    const deviceId = this.deviceId;
    if (!deviceId) {
      this._error = "Could not remove the feed: the feeder was not found";
      return;
    }
    const removed = await this._run("Could not remove the feed", () =>
      this.hass.callService("kibble", "schedule_remove", { device_id: deviceId, entry_id: entry.id }),
    );
    if (removed) this._closeForm();
  }

  private async _toggle(entry: ScheduleEntry): Promise<void> {
    const deviceId = this.deviceId;
    if (!deviceId) return;
    this._error = null;
    this._toggling = new Set(this._toggling).add(entry.id);
    try {
      await this.hass.callService("kibble", "schedule_set_enabled", { device_id: deviceId, entry_id: entry.id, enabled: !entry.enabled });
    } catch (error) {
      this._error = `Could not ${entry.enabled ? "pause" : "turn on"} the feed: ${serviceErrorMessage(error)}`;
    } finally {
      const next = new Set(this._toggling);
      next.delete(entry.id);
      this._toggling = next;
    }
  }

  /** Like `_run`, but a failure from inside the open form lands in the skip block (`inForm`),
   * not in the list's error line far above it. */
  private async _runSkip(failure: string, inForm: boolean, call: () => Promise<unknown>): Promise<boolean> {
    this._error = null;
    this._skipError = null;
    this._busy = true;
    try {
      await call();
      return true;
    } catch (error) {
      const message = `${failure}: ${serviceErrorMessage(error)}`;
      if (inForm) this._skipError = message;
      else this._error = message;
      return false;
    } finally {
      this._busy = false;
    }
  }

  private async _applySkip(entry: ScheduleEntry): Promise<void> {
    const deviceId = this.deviceId;
    if (!deviceId) {
      this._skipError = "Could not skip: the feeder was not found";
      return;
    }
    const draft = this._skipDraft;
    const skipped = await this._runSkip("Could not skip", true, () => this.hass.callService("kibble", "schedule_skip", skipRequestData(deviceId, entry.id, draft)));
    if (skipped) {
      fireHaptic("success");
      this._closeForm();
    }
  }

  private async _cancelSkip(entry: ScheduleEntry, inForm: boolean): Promise<void> {
    const deviceId = this.deviceId;
    if (!deviceId) {
      this._error = "Could not cancel the skip: the feeder was not found";
      return;
    }
    const cancelled = await this._runSkip("Could not cancel the skip", inForm, () => this.hass.callService("kibble", "schedule_skip", skipCancelData(deviceId, entry.id)));
    if (cancelled) {
      fireHaptic("success");
      if (inForm) this._closeForm();
    }
  }

  static styles = css`
    :host {
      display: block;
    }
    .entries {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
    }
    .entries li {
      border-top: 1px solid var(--divider-color);
    }
    .entries li:first-child {
      border-top: none;
    }
    .empty {
      margin: 0 0 8px;
      color: var(--secondary-text-color);
      font-size: var(--kibble-schedule-size, 14px);
    }
    .error {
      margin: 0 0 8px;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: var(--kibble-schedule-size, 14px);
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
      color: var(--error-color, #db4437);
    }
    .row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .row.paused .time,
    .row.paused .amount-value {
      color: var(--secondary-text-color);
    }
    .row-main {
      flex: 1;
      min-width: 0;
      display: grid;
      grid-template-columns: 4.6em 1fr 1fr;
      align-items: center;
      gap: 8px;
      min-height: var(--kibble-touch-target, 48px);
      padding: 6px 0;
      background: none;
      border: none;
      font: inherit;
      color: var(--primary-text-color);
      text-align: left;
      cursor: pointer;
    }
    .row-main.single {
      grid-template-columns: 4.6em 1fr;
    }
    .time {
      font-size: 16px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .amount {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .amount-name {
      font-size: 12px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .amount-value {
      font-size: 16px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .amount.zero .amount-value {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .switch {
      flex: none;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: var(--kibble-touch-target, 48px);
      padding: 0 0 0 4px;
      background: none;
      border: none;
      font: inherit;
      font-size: 12px;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .switch-word {
      min-width: 3.6em;
      text-align: left;
    }
    .track {
      position: relative;
      width: 40px;
      height: 24px;
      border-radius: 12px;
      background: var(--divider-color);
      transition: background 0.15s ease;
    }
    .thumb {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      transition: transform 0.15s ease;
    }
    .switch.on .track {
      background: var(--kibble-feed, #43a96a);
    }
    .switch.on .thumb {
      transform: translateX(16px);
    }
    button:disabled {
      cursor: default;
      opacity: 0.5;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--kibble-amber-dark, #de8a3a);
      outline-offset: 2px;
    }
    .add {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
      min-height: var(--kibble-touch-target, 48px);
      padding: 0 12px 0 0;
      background: none;
      border: none;
      font: inherit;
      font-size: var(--kibble-schedule-size, 14px);
      font-weight: 600;
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .add-icon {
      display: flex;
      font-size: 20px;
    }
    .form-slot {
      border-top: 1px solid var(--divider-color);
      padding-top: 8px;
    }
    .form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin: 8px 0;
      padding: 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }
    h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
    }
    .field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .field-label {
      min-width: 0;
      font-size: var(--kibble-schedule-size, 14px);
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    input[type="time"],
    input[type="date"] {
      min-height: 44px;
      box-sizing: border-box;
      padding: 0 12px;
      border: 2px solid var(--divider-color);
      border-radius: 8px;
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      font: inherit;
      font-size: 16px;
      font-variant-numeric: tabular-nums;
    }
    kibble-stepper {
      flex: none;
    }
    .hint {
      margin: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .confirm-text {
      margin: 0;
      font-size: var(--kibble-schedule-size, 14px);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .spacer {
      flex: 1;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 44px;
      padding: 0 16px;
      border-radius: 8px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .btn.primary {
      border-color: transparent;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
    }
    .btn.danger {
      border-color: transparent;
      background: var(--error-color, #db4437);
      color: #fff;
    }
    .btn.danger-text {
      border-color: transparent;
      padding: 0 8px;
      color: var(--error-color, #db4437);
    }
    .btn-icon {
      display: flex;
      font-size: 18px;
    }
    .skip-line {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 0 0 4px;
    }
    .skip-line-icon {
      flex: none;
      display: flex;
      font-size: 18px;
      color: var(--kibble-amber-dark, #de8a3a);
    }
    .skip-line-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      font-size: 13px;
    }
    .skip-line-title {
      font-weight: 600;
    }
    .skip-line-detail {
      color: var(--secondary-text-color);
    }
    .link-btn {
      flex: none;
      min-height: 44px;
      padding: 0 8px;
      background: none;
      border: none;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      text-decoration: underline;
      text-underline-offset: 3px;
      cursor: pointer;
    }
    .skip {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    h4 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
    }
    .skip-intro {
      margin: 0;
      font-size: var(--kibble-schedule-size, 14px);
      color: var(--secondary-text-color);
    }
    .skip-preview {
      margin: 0;
      font-size: var(--kibble-schedule-size, 14px);
    }
    .skip-active {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--kibble-amber-dark, #de8a3a) 14%, transparent);
    }
    .skip-active-icon {
      flex: none;
      display: flex;
      font-size: 22px;
      color: var(--kibble-amber-dark, #de8a3a);
    }
    .skip-active-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      font-size: var(--kibble-schedule-size, 14px);
    }
    .skip-active-text span {
      color: var(--secondary-text-color);
    }
    .segmented {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
      padding: 4px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .seg {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      color: var(--secondary-text-color);
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .seg input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .seg.on {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    .seg:has(input:focus-visible) {
      outline: 2px solid var(--kibble-amber-dark, #de8a3a);
      outline-offset: 2px;
    }
    .seg:has(input:disabled) {
      opacity: 0.5;
      cursor: default;
    }
    @media (prefers-reduced-motion: reduce) {
      .track,
      .seg,
      .thumb {
        transition: none;
      }
    }
  `;
}

customElements.define("kibble-schedule-editor", KibbleScheduleEditor);

declare global {
  interface HTMLElementTagNameMap {
    "kibble-schedule-editor": KibbleScheduleEditor;
  }
}
