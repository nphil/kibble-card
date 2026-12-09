/** The feeder's activity as one calm, continuously-scrolling list: every visit, meal and feed,
 * newest first, grouped by day and collapsed when the same cat repeats the same kind of event
 * within a few minutes. A thin coloured rail (one dot per row, in the cat's own colour) runs
 * down the left, time to its left, content to its right -- a real chronological sequence, so a
 * rail is earned here rather than decorative. Exactly three titles exist for a named/finished
 * event -- "<Cat> came by", "<Cat> ate", "Fed N portion(s)" -- the cat's own name tinted in its
 * colour, never a raw class string. A meal or feed with both a before and after photo shows them
 * as a real, readable pair right in the row; a visit shows a large round photo. A visit nobody
 * has named asks "Who was here?" instead of a title. Tapping any row opens the event sheet, where
 * each photo is named one at a time; the "Check photos" bar at the top opens the review queue for
 * every photo still waiting. The whole list
 * sits on one card surface with the page's own scroll carrying it by
 * default (an optional `max_height` opts back into a bounded, internally-scrolling rail); older
 * pages load automatically as an intersection sentinel comes into view. A freshly pushed event
 * slides and fades in once; nothing else animates on its own. See
 * `kibble/docs/36-ai-pipeline.md` for the full contract this renders.
 */

import type { CustomCardEntry } from "./kibble-card";
import { LitElement, css, html, nothing } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import type { CatsResponse, EventDetail, HomeAssistant, KibbleTimelineCardConfig, Sample, TimelineEvent } from "./types";
import { resolveKibbleEntities, type KibbleEntities } from "./lib/resolve-entities";
import { resolveEntryId } from "./lib/entry-id";
import { ImageUrlCache } from "./lib/image-cache";
import { TimelineFeed } from "./lib/timeline-feed";
import { WsQuery } from "./lib/ws-query";
import { reviewSummaryMessage } from "./lib/review-summary";
import { answerOutbox, type Delivery, type EntryOutbox } from "./lib/answer-sync";
import { describeDrops, type OutboxEvent } from "./lib/answer-outbox";
import type { AteChosenDetail } from "./components/kibble-who-ate";
import {
  activeBowlSeconds,
  compareAssets,
  detectTimelineMode,
  estimateFountainMl,
  eventDuration,
  feedTitle,
  filterTimelineItems,
  groupByDay,
  groupConsecutive,
  modeCatVerb,
  modeEventTitle,
  modeGroupCountLabel,
  needsIdentification,
  orderTogetherEvents,
  railStyle,
  rowThumbAsset,
  summarizeTodayByCat,
  timeLabel,
  togetherDrinkMl,
  togetherTitle,
  spanDuration,
  type EventGroup,
  type TimelineDay,
  type TimelineDeviceMode,
  type TimelineFilter,
  type TodayCatStat,
} from "./lib/timeline";
import { catSilhouette } from "./lib/brand-shapes";
import { mdiIcon } from "./lib/mdi-icons";
import { onReviewChange } from "./lib/review-bus";
import { catColorAt } from "./styles/tokens";
import { fallbackCatColor } from "./lib/cat-colors";
import "./components/kibble-image";
import "./components/kibble-avatar";
import "./components/kibble-label-sheet";
import "./components/kibble-review-entry";
import "./timeline-editor";

const EMPTY_ENTITIES: KibbleEntities = { deviceId: "", catPresence: [] };
const DEFAULT_LIMIT = 30;

/** A photo as it will read once its waiting answer is delivered ("follow" hands it back to its visit). */
function answeredSample(sample: Sample, label: string): Sample {
  const answer = label === "follow" ? null : label;
  return { ...sample, review: answer, label: answer };
}

export class KibbleTimelineCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    previewEvents: { attribute: false },
    previewCats: { attribute: false },
    previewPendingCount: { type: Number },
    _filter: { state: true },
    _catFilter: { state: true },
    _sheetSummary: { state: true },
    _sheetSamples: { state: true },
    _sheetSceneSubjects: { state: true },
    _sheetSessionCats: { state: true },
    _sheetSamplesFailed: { state: true },
    _sheetGroup: { state: true },
    _sheetTogether: { state: true },
    _edgeTop: { state: true },
    _edgeBottom: { state: true },
  };

  declare hass: HomeAssistant;
  declare _config: KibbleTimelineCardConfig | undefined;
  /** Optional preview data injected by the local interactive harness. */
  declare previewEvents: TimelineEvent[] | undefined;
  declare previewCats: Array<{ name: string; color: number }> | undefined;
  declare previewPendingCount: number;
  declare _filter: TimelineFilter;
  declare _catFilter: string | null;
  declare _sheetSummary: TimelineEvent | null;
  declare _sheetSamples: EventDetail["samples"] | null;
  declare _sheetSceneSubjects: EventDetail["scene_subjects"];
  declare _sheetSessionCats: EventDetail["cats"] | null;
  declare _sheetSamplesFailed: boolean;
  declare _sheetGroup: TimelineEvent[];
  declare _sheetTogether: boolean;
  declare _edgeTop: boolean;
  declare _edgeBottom: boolean;

  private _entities: KibbleEntities = EMPTY_ENTITIES;
  private _entryId: string | undefined;
  private _resolvedEntities: HomeAssistant["entities"] | undefined;
  private _resolvedDevices: HomeAssistant["devices"] | undefined;
  private _resolvedDeviceId: string | undefined;
  private _timelineFeed = new TimelineFeed(() => this.requestUpdate());
  private _imageCache = new ImageUrlCache();
  private _catsQuery = new WsQuery<CatsResponse>(() => this.requestUpdate());
  private _catsEntryId: string | undefined;
  private _detailGeneration = 0;
  private _sheetTrigger: HTMLElement | null = null;
  private _sentinelRef = createRef<HTMLDivElement>();
  private _railRef = createRef<HTMLDivElement>();
  private _sentinelObserver: IntersectionObserver | null = null;
  private _observedSentinel: Element | null = null;
  private _observedSentinelCapped: boolean | null = null;
  /** The newest uid already rendered once; only new live rows get the entrance animation. */
  private _newestKnownUid: string | null = null;
  private _animateUids = new Set<string>();
  /** Photos answered while the sheet is open, reduced to one toast on close. */
  private _sheetPhotoUids = new Set<string>();
  private _stopReviewListening: (() => void) | null = null;
  private _outbox: EntryOutbox | null = null;
  private _unsubscribeOutbox: (() => void) | null = null;

  constructor() {
    super();
    this.previewPendingCount = 0;
    this._filter = "all";
    this._catFilter = null;
    this._sheetSummary = null;
    this._sheetSamples = null;
    this._sheetSceneSubjects = [];
    this._sheetSessionCats = null;
    this._sheetSamplesFailed = false;
    this._sheetGroup = [];
    this._sheetTogether = false;
    this._edgeTop = false;
    this._edgeBottom = false;
  }

  setConfig(config: KibbleTimelineCardConfig): void {
    if (!config.device_id && !this.previewEvents) {
      throw new Error("Kibble Timeline card: a device is required. Choose it in the card editor.");
    }
    this._config = config;
  }

  getCardSize(): number {
    return 6;
  }

  static getStubConfig(hass: HomeAssistant): KibbleTimelineCardConfig {
    const kibbleEntity = Object.values(hass.entities ?? {}).find((entry) => entry.platform === "kibble");
    return { type: "custom:kibble-timeline-card", device_id: kibbleEntity?.device_id ?? "" };
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("kibble-timeline-card-editor");
  }

  connectedCallback(): void {
    super.connectedCallback();
    // A visit named anywhere on the page (the queue, another card's sheet) refreshes this list.
    this._stopReviewListening = onReviewChange(
      () => this._entryId,
      () => {
        this._timelineFeed.refresh(this.hass, this._entryId, this._config?.limit ?? DEFAULT_LIMIT);
        this._refreshCats();
        const open = this._sheetSummary?.uid;
        if (open) this._loadEventDetail(open, true);
      },
    );
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopReviewListening?.();
    this._stopReviewListening = null;
    this._unsubscribeOutbox?.();
    this._unsubscribeOutbox = null;
    this._outbox = null;
    this._imageCache.dispose();
    this._timelineFeed.dispose();
    this._sentinelObserver?.disconnect();
    this._catsEntryId = undefined;
    this._detailGeneration += 1;
  }

  protected willUpdate(): void {
    const deviceId = this._config?.device_id;
    if (
      this.hass &&
      deviceId &&
      (this.hass.entities !== this._resolvedEntities || this.hass.devices !== this._resolvedDevices || deviceId !== this._resolvedDeviceId)
    ) {
      this._resolvedEntities = this.hass.entities;
      this._resolvedDevices = this.hass.devices;
      this._resolvedDeviceId = deviceId;
      this._entities = resolveKibbleEntities(this.hass.entities ?? {}, deviceId);
      this._entryId = resolveEntryId(this.hass.devices ?? {}, deviceId);
    }
    if (this.hass && this._entryId) this._joinOutbox(answerOutbox(this.hass, this._entryId));
    this._timelineFeed.sync(this.hass, this._entryId, this._config?.limit ?? DEFAULT_LIMIT);
    const hass = this.hass;
    if (hass && this._entryId && hass.callWS && this._entryId !== this._catsEntryId) {
      this._catsEntryId = this._entryId;
      const entryId = this._entryId;
      this._catsQuery.sync(entryId, () => hass.callWS!({ type: "kibble/cats", entry_id: entryId }).then((r) => r as CatsResponse));
    }
    this._syncAnimation();
  }

  /** Identifies rows to animate: everything newer than the newest uid we knew about last time,
   * but only once we've actually seen a first list (never animates the initial load). */
  private _syncAnimation(): void {
    const items = this._timelineFeed.state.items;
    if (!items || items.length === 0) return;
    const newest = items[0]!.uid;
    if (newest === this._newestKnownUid) {
      this._animateUids = new Set();
      return;
    }
    const animate = new Set<string>();
    if (this._newestKnownUid !== null) {
      for (const item of items) {
        if (item.uid === this._newestKnownUid) break;
        animate.add(item.uid);
      }
    }
    this._animateUids = animate;
    this._newestKnownUid = newest;
  }

  protected updated(): void {
    this._syncSentinel();
    this._updateEdges();
  }

  /** The load-more sentinel must be observed relative to the rail itself whenever the rail is
   * the one actually scrolling (the default, bounded layout) -- otherwise the 200px preload
   * margin is measured against the viewport, which for a rail that scrolls internally is the
   * wrong box entirely. When `max_height: none` opts back into page scroll, the viewport is
   * once again the right (and only) root. Recreated whenever the sentinel element or which
   * mode applies changes, not just the element. */
  private _syncSentinel(): void {
    const element = this._sentinelRef.value ?? null;
    const capped = railStyle(this._config?.max_height) !== "";
    if (element === this._observedSentinel && capped === this._observedSentinelCapped) return;
    this._sentinelObserver?.disconnect();
    this._observedSentinel = element;
    this._observedSentinelCapped = capped;
    if (!element) {
      this._sentinelObserver = null;
      return;
    }
    this._sentinelObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) this._loadOlder();
      },
      { root: capped ? this._railRef.value : null, rootMargin: "200px" },
    );
    this._sentinelObserver.observe(element);
  }

  private _onRailScroll = (): void => {
    this._updateEdges();
  };

  /** Recomputes whether the rail is scrolled away from its top/bottom edge, re-run after every
   * update (paging in older rows, a live push, or a config change all resize the scrollable
   * content) and on every scroll of the rail itself. */
  private _updateEdges(): void {
    const el = this._railRef.value;
    if (!el) {
      if (this._edgeTop || this._edgeBottom) {
        this._edgeTop = false;
        this._edgeBottom = false;
      }
      return;
    }
    const top = el.scrollTop > 2;
    const bottom = el.scrollHeight - el.scrollTop - el.clientHeight > 2;
    if (top !== this._edgeTop) this._edgeTop = top;
    if (bottom !== this._edgeBottom) this._edgeBottom = bottom;
  }

  private _locale(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _mode(): TimelineDeviceMode {
    const deviceId = this._config?.device_id;
    const devices = this.hass?.devices as
      | Record<string, { model?: string | null }>
      | undefined;
    const model = deviceId ? devices?.[deviceId]?.model : null;
    return detectTimelineMode(this._config?.mode, model);
  }

  private _catColor(name: string | null): string | null {
    if (!name) return null;
    const preview = this.previewCats?.find((c) => c.name === name);
    if (preview) return catColorAt(preview.color);
    const cat = this._catsQuery.state.data?.cats.find((c) => c.name === name);
    return cat ? catColorAt(cat.color) : fallbackCatColor(name);
  }

  private _renderSummaryStrip(stats: TodayCatStat[], mode: TimelineDeviceMode) {
    if (stats.length === 0) return nothing;
    return html`
      <div class="summary-strip" role="group" aria-label="Today by cat">
        ${stats.map((stat) => {
          const color = this._catColor(stat.cat) ?? "var(--secondary-text-color)";
          const active = this._catFilter === stat.cat;
          const unit = mode === "fountain" ? "drink" : "meal";
          const mainCount =
            stat.sessions > 0
              ? `${stat.sessions} ${unit}${stat.sessions === 1 ? "" : "s"}`
              : `${stat.visits} visit${stat.visits === 1 ? "" : "s"}`;
          const vol = mode === "fountain" && stat.estimatedMl > 0 ? ` · ~${stat.estimatedMl} mL` : "";
          return html`
            <button
              type="button"
              class="cat-pill ${active ? "active" : ""}"
              style=${`--cat-color:${color}`}
              aria-pressed=${String(active)}
              @click=${() => {
                this._catFilter = active ? null : stat.cat;
              }}
            >
              <span class="cat-pill-dot"></span>
              <span class="cat-pill-name">${stat.cat}</span>
              <span class="cat-pill-stats">${mainCount}${vol}</span>
            </button>
          `;
        })}
      </div>
    `;
  }

  render() {
    if (!this._config || !this.hass) return nothing;
    const mode = this._mode();
    const isPreview = this.previewEvents !== undefined;
    const timelineState = this._timelineFeed.state;
    const rawItems = isPreview ? (this.previewEvents ?? []) : (timelineState.items ?? []);
    const now = new Date();
    const todayStats = summarizeTodayByCat(rawItems, now);
    const filteredItems = filterTimelineItems(rawItems, this._filter, this._catFilter);
    const groups = groupConsecutive(filteredItems, now.getTime() / 1000);
    const days = groupByDay(groups, now);
    const hasMore = !isPreview && timelineState.hasMore;
    const showEmpty =
      !isPreview &&
      !timelineState.error &&
      !timelineState.loading &&
      timelineState.items !== null &&
      days.length === 0;
    const showFilteredEmpty = days.length === 0 && rawItems.length > 0;
    const heading = this._config.name?.trim() || "";
    const filterLabels: ReadonlyArray<{ value: TimelineFilter; label: string }> =
      mode === "fountain"
        ? [
            { value: "all", label: "All" },
            { value: "cats", label: "Cats" },
            { value: "device", label: "Cycles" },
          ]
        : [
            { value: "all", label: "All" },
            { value: "cats", label: "Cats" },
            { value: "device", label: "Feeds" },
          ];

    return html`
      <ha-card data-mode=${mode}>
        <div class="container">
          <div class="card-header ${heading ? "" : "no-title"}">
            ${heading ? html`<h3 class="label">${heading}</h3>` : nothing}
            <div class="filters ${heading ? "" : "filters-full"}" role="group" aria-label="Filter activity">
              ${filterLabels.map(
                (f) => html`
                  <button
                    type="button"
                    class="filter-btn"
                    aria-pressed=${String(this._filter === f.value)}
                    @click=${() => {
                      this._filter = f.value;
                    }}
                  >
                    ${f.label}
                  </button>
                `,
              )}
            </div>
          </div>

          ${this._renderSummaryStrip(todayStats, mode)}

          ${isPreview && this.previewPendingCount > 0
            ? html`
                <button
                  type="button"
                  class="preview-review-bar"
                  @click=${() =>
                    this.dispatchEvent(
                      new CustomEvent("timeline-review-requested", { bubbles: true, composed: true }),
                    )}
                >
                  <span class="preview-review-copy">
                    <strong>Check photos</strong>
                    <span>${this.previewPendingCount} waiting to confirm for training</span>
                  </span>
                  <span class="preview-review-badge">${this.previewPendingCount}</span>
                </button>
              `
            : !isPreview
              ? html`
                  <kibble-review-entry
                    class="review-entry"
                    .hass=${this.hass}
                    .entryId=${this._entryId}
                    .deviceMode=${mode}
                    .cats=${this._catsQuery.state.data?.cats ?? []}
                    .cache=${this._imageCache}
                    .revision=${timelineState.items}
                  ></kibble-review-entry>
                `
              : nothing}

          <div class="rail-wrap">
            <div class="rail" style=${railStyle(this._config.max_height)} @scroll=${this._onRailScroll} ${ref(this._railRef)}>
              ${!isPreview && timelineState.error ? this._renderError(timelineState.error) : nothing}
              ${showEmpty ? this._renderEmpty(mode) : nothing}
              ${showFilteredEmpty
                ? html`<p class="empty">No matching events for this filter.</p>`
                : nothing}
              ${days.map((day) => this._renderDay(day))}
              ${hasMore ? html`<div class="sentinel" ${ref(this._sentinelRef)}></div>` : nothing}
              ${!isPreview && timelineState.loadingMore ? html`<p class="loading-more">Loading older events…</p>` : nothing}
            </div>
            <div class="edge-fade edge-fade-top ${this._edgeTop ? "visible" : ""}"></div>
            <div class="edge-fade edge-fade-bottom ${this._edgeBottom ? "visible" : ""}"></div>
          </div>
        </div>
      </ha-card>
      <kibble-label-sheet
        ?open=${this._sheetSummary !== null}
        .hass=${this.hass}
        .entryId=${this._entryId}
        .deviceMode=${mode}
        .cache=${this._imageCache}
        .cats=${this._catsQuery.state.data?.cats ?? []}
        .summary=${this._sheetSummary}
        .samples=${this._sheetSamples}
        .sceneSubjects=${this._sheetSceneSubjects}
        .sessionCats=${this._sheetSessionCats}
        .samplesFailed=${this._sheetSamplesFailed}
        .group=${this._sheetGroup}
        .groupTogether=${this._sheetTogether}
        @close-requested=${this._closeSheet}
        @sample-answer-requested=${this._onSampleAnswer}
        @ate-chosen=${this._onAteChosen}
        @event-requested=${this._onEventRequested}
        @samples-retry-requested=${this._onSamplesRetryRequested}
      ></kibble-label-sheet>
    `;
  }

  private _renderEmpty(mode: TimelineDeviceMode) {
    return html`<p class="empty">
      ${mode === "fountain"
        ? "Nothing to show yet. Drinks, visits, and tray cycles appear here as they happen."
        : "Nothing to show yet. Feeds and visits appear here as they happen."}
    </p>`;
  }

  private _renderError(message: string) {
    return html`
      <div class="error">
        <span>Couldn't load the timeline. ${message}</span>
        <button type="button" @click=${this._retryTimeline}>Try again</button>
      </div>
    `;
  }

  private _renderDay(day: TimelineDay) {
    return html`
      <div class="day">
        <div class="day-label">${day.label}</div>
        <div class="day-items">${day.groups.map((group) => this._renderRow(group))}</div>
      </div>
    `;
  }

  private _renderRow(group: EventGroup) {
    const event = group.event;
    const mode = this._mode();
    const together = group.together === true;
    const time = timeLabel(group.start ?? event.start, this._locale());
    const cycleColor = mode === "fountain" && event.kind === "feed" ? "#0284c7" : "var(--secondary-text-color)";
    const color = together ? "var(--secondary-text-color)" : this._catColor(event.cat) ?? cycleColor;
    const animate = group.events.some((member) => this._animateUids.has(member.uid));
    return html`
      <div class="row ${animate ? "row-enter" : ""}">
        <time class="time">${time}</time>
        <span class="dot-col"><span class="dot" style="--dot-color:${together ? this._togetherDotStyle(group.events) : color}"></span></span>
        <div class="content">${together ? this._renderTogether(group) : this._renderKnown(group, color)}</div>
      </div>`;
  }

  private _renderTogether(group: EventGroup) {
    const mode = this._mode();
    const title = togetherTitle(group.events, mode);
    const duration = group.start != null && group.end != null ? spanDuration(group.start, group.end) : null;
    const drinkMl = togetherDrinkMl(group.events, mode);
    return html`
      <div class="together-heading">
        <button type="button" class="together-open" aria-label=${title} @click=${(event: Event) => this._openSheet(group, event.currentTarget as HTMLElement)}>
          <span class="title-line">
            <span class="title together-title">${this._renderTogetherTitle(group.events, mode)}</span>
            ${drinkMl !== null ? html`<span class="volume-badge">~${drinkMl} mL</span>` : nothing}
          </span>
        </button>
      </div>
      ${duration ? html`<span class="meta">for ${duration}</span>` : nothing}
      ${this._renderTogetherMedia(group)}`;
  }

  private _renderTogetherTitle(events: readonly TimelineEvent[], mode: TimelineDeviceMode) {
    const lanes = orderTogetherEvents(events);
    const names = lanes.map((lane) => lane.cat
      ? html`<span class="cat-name" style="color:${this._catColor(lane.cat) ?? "var(--secondary-text-color)"}">${lane.cat}</span>`
      : html`<span class="together-unknown-name">Who?</span>`);
    const joinedNames = html`${names.map((name, index) => html`${index === 0 ? nothing : index === names.length - 1 ? (names.length === 2 ? " and " : ", and ") : ", "}${name}`)}`;
    const first = lanes[0];
    if (first && first.kind !== "feed" && lanes.every((lane) => lane.kind === first.kind && lane.open === first.open)) {
      const plural = names.length > 1;
      const verb = first.open
        ? first.kind === "eat"
          ? mode === "fountain"
            ? plural ? "are drinking" : "is drinking"
            : plural ? "are eating" : "is eating"
          : plural ? "are here" : "is here"
        : modeCatVerb(first, mode);
      return html`${joinedNames} ${verb}`;
    }
    return html`${lanes.map((lane, index) => html`${index ? ", " : nothing}${names[index]} ${modeCatVerb(lane, mode)}`)}`;
  }
  private _togetherDotStyle(events: readonly TimelineEvent[]): string {
    const lanes = orderTogetherEvents(events);
    if (lanes.length === 0) return "var(--secondary-text-color)";
    const segment = 100 / lanes.length;
    const stops = lanes.map((lane, index) => {
      const color = lane.cat ? this._catColor(lane.cat) ?? "var(--secondary-text-color)" : "var(--secondary-text-color)";
      return `${color} ${index * segment}% ${(index + 1) * segment}%`;
    });
    return `conic-gradient(${stops.join(", ")})`;
  }

  private _renderTogetherMedia(group: EventGroup) {
    const events = group.events;
    const compareEvent = events.find((event) => event.kind === "eat" && compareAssets(event) !== null);
    const mediaEvent = events.find((event) => event.kind === "eat" && Boolean(event.clip) && Boolean(event.scene))
      ?? events.find((event) => Boolean(event.scene))
      ?? events.find((event) => event.kind === "eat" && Boolean(event.clip))
      ?? events.find((event) => event.kind === "eat" && Boolean(event.thumb))
      ?? events.find((event) => Boolean(event.thumb))
      ?? group.event;
    const poster = events.find((event) => event.scene)?.scene ?? events.find((event) => event.thumb)?.thumb ?? null;
    const mediaGroup = { ...group, event: mediaEvent };

    if (compareEvent) {
      const compare = compareAssets(compareEvent);
      if (compare) {
        const compareGroup = { ...group, event: compareEvent };
        if (!poster) return html`<div class="media media-eat">${this._renderComparePair(compareGroup, compare, "full")}</div>`;
        return html`
          <div class="media media-eat">
            ${this._renderPhotoButton(mediaGroup, poster, "photo-tile photo-third")}
            ${this._renderComparePair(compareGroup, compare, "third")}
          </div>
        `;
      }
    }
    return html`<div class="media">${this._renderPhotoButton(mediaGroup, poster, "photo-tile photo-visit")}</div>`;
  }

  private _renderKnown(group: EventGroup, color: string) {
    const event = group.event;
    return html`
      ${this._renderTitle(group, color)}
      ${this._renderMeta(event)}
      ${this._renderMedia(group, event)}`;
  }

  private _renderTitle(group: EventGroup, color: string) {
    const event = group.event;
    const mode = this._mode();
    const titleBody = event.kind === "feed"
      ? html`${mode === "fountain" ? "Flushed the tray" : feedTitle(event)}`
      : event.cat
        ? html`<span class="cat-name" style="color:${color}">${event.cat}</span> ${modeCatVerb(event, mode)}`
        : html`${event.open ? (event.kind === "eat" ? (mode === "fountain" ? "Someone is drinking" : "Someone is eating") : "Someone is here") : "Who was here?"}`;
    const asks = needsIdentification(event);
    const spokenTitle = modeEventTitle(event, mode);
    const label = asks ? `Who was here? ${timeLabel(event.start, this._locale())}` : `Review ${spokenTitle}, ${timeLabel(event.start, this._locale())}`;
    const drinkMl = mode === "fountain" && event.kind === "eat" ? estimateFountainMl(activeBowlSeconds(event)) : null;
    return html`<button type="button" class="title-open ${asks ? "asks" : ""}" aria-label=${label} @click=${(click: Event) => this._openSheet(group, click.currentTarget as HTMLElement)}>
      <span class="title-line">
        <span class="title">${titleBody}</span>
        ${asks ? html`<span class="ask-chevron">${mdiIcon("chevronRight")}</span>` : nothing}
        ${event.open ? this._renderLiveRing(color) : nothing}
        ${drinkMl !== null ? html`<span class="volume-badge">~${drinkMl} mL</span>` : nothing}
        ${group.events.length > 1 ? html`<span class="count-badge">${modeGroupCountLabel(event.kind, group.events.length, mode)}</span>` : nothing}
      </span></button>`;
  }

  private _renderLiveRing(color: string) {
    return html`
      <span class="live-badge" style="--dot-color:${color}" aria-label="Happening now">
        <span class="live-core"></span>
        <span class="live-pulse"></span>
      </span>
    `;
  }

  private _renderMeta(event: TimelineEvent) {
    const mode = this._mode();
    if (event.kind === "feed") {
      return mode === "fountain" ? html`<span class="meta">Fresh OneWay rinse</span>` : nothing;
    }
    const duration = eventDuration(event);
    return duration ? html`<span class="meta">for ${duration}</span>` : nothing;
  }

  private _renderMedia(group: EventGroup, event: TimelineEvent) {
    const compare = compareAssets(event);
    if (event.kind === "feed") {
      // A feed with no before/after pair is just a text row: a stand-in tile per feed would
      // fill the timeline with identical blocks that carry no information.
      return compare ? this._renderComparePair(group, compare, "full") : nothing;
    }
    const thumbAsset = rowThumbAsset(event);
    if (event.kind === "eat" && compare) {
      // No thumb and no scene: the grey silhouette tile a `_renderPhotoButton` fallback would
      // show here carries no information at all when the before/after pair already shows the
      // cat -- drop it and let the pair take the row's full width instead.
      if (!thumbAsset) {
        return html`<div class="media media-eat">${this._renderComparePair(group, compare, "full")}</div>`;
      }
      return html`
        <div class="media media-eat">
          ${this._renderPhotoButton(group, thumbAsset, "photo-tile photo-third")}
          ${this._renderComparePair(group, compare, "third")}
        </div>
      `;
    }
    return html`<div class="media">${this._renderPhotoButton(group, thumbAsset, "photo-tile photo-visit")}</div>`;
  }

  private _renderPhotoButton(group: EventGroup, asset: TimelineEvent["thumb"], extraClass: string) {
    const event = group.event;
    const hasClip = event.kind === "eat" && Boolean(event.clip);
    const label = `View and correct: ${modeEventTitle(event, this._mode())}, ${timeLabel(event.start, this._locale())}${hasClip ? ". Has video." : ""}`;
    return html`
      <button type="button" class="${extraClass}" aria-label=${label} @click=${(e: Event) => this._openSheet(group, e.currentTarget as HTMLElement)}>
        ${asset
          ? html`<kibble-image .hass=${this.hass} .asset=${asset} .cache=${this._imageCache} alt=""></kibble-image>`
          : html`<span class="neutral-icon">${catSilhouette()}</span>`}
        ${hasClip ? html`<span class="clip-badge">${mdiIcon("play")}</span>` : nothing}
      </button>
    `;
  }

  private _renderComparePair(group: EventGroup, compare: { before: TimelineEvent["before"]; after: TimelineEvent["after"] }, size: "third" | "full") {
    const label = `View and correct: ${modeEventTitle(group.event, this._mode())}, ${timeLabel(group.event.start, this._locale())}`;
    return html`
      <div class="compare-pair ${size === "full" ? "compare-full" : "compare-third"}">
        <button type="button" class="compare-tile" aria-label=${`${label}. Before.`} @click=${(e: Event) => this._openSheet(group, e.currentTarget as HTMLElement)}>
          ${compare.before ? html`<kibble-image .hass=${this.hass} .asset=${compare.before} .cache=${this._imageCache} alt=""></kibble-image>` : nothing}
          <span class="compare-label">Before</span>
        </button>
        <button type="button" class="compare-tile" aria-label=${`${label}. After.`} @click=${(e: Event) => this._openSheet(group, e.currentTarget as HTMLElement)}>
          ${compare.after ? html`<kibble-image .hass=${this.hass} .asset=${compare.after} .cache=${this._imageCache} alt=""></kibble-image>` : nothing}
          <span class="compare-label">After</span>
        </button>
      </div>
    `;
  }

  private _refreshCats(): void {
    const hass = this.hass;
    const entryId = this._entryId;
    if (!hass?.callWS || !entryId) return;
    this._catsQuery.refresh(() => hass.callWS!({ type: "kibble/cats", entry_id: entryId }).then((r) => r as CatsResponse));
  }

  /** Shows a session's detail. Answers still waiting in the outbox are laid over it, so a refresh
   * never flips a photo that was just answered back to unanswered. */
  private _applySheetDetail(detail: EventDetail): void {
    const pending = this._outbox?.pendingPhotoLabels();
    const askedAte = this._outbox?.entries.some((entry) => entry.answer.kind === "ate" && entry.answer.visitUid === detail.event.uid) ?? false;
    this._sheetSummary = askedAte ? { ...detail.event, needs_ate: false } : detail.event;
    this._sheetSamples = detail.samples.map((sample) => {
      const label = pending?.get(sample.uid);
      return label === undefined ? sample : answeredSample(sample, label);
    });
    this._sheetSceneSubjects = detail.scene_subjects;
    this._sheetSessionCats = detail.cats;
    this._sheetSamplesFailed = false;
    this.requestUpdate();
  }

  /** Resolves any timeline row uid to its complete feeder session for the shared sheet. */
  private _loadEventDetail(uid: string, keepData = false): void {
    const member = this._sheetGroup.find((candidate) => candidate.uid === uid);
    if (member) this._sheetSummary = member;
    if (!keepData) {
      this._sheetSamples = null;
      this._sheetSceneSubjects = [];
      this._sheetSessionCats = null;
      this._sheetSamplesFailed = false;
    }
    const generation = ++this._detailGeneration;
    const hass = this.hass;
    const entryId = this._entryId;
    if (!hass?.callWS || !entryId) {
      this._sheetSamplesFailed = !keepData;
      return;
    }
    hass.callWS({ type: "kibble/event", entry_id: entryId, uid })
      .then((result) => {
        if (generation !== this._detailGeneration) return;
        this._applySheetDetail(result as EventDetail);
      })
      .catch(() => {
        if (generation !== this._detailGeneration) return;
        if (!keepData) this._sheetSamplesFailed = true;
        this.requestUpdate();
      });
  }

  private _openSheet(group: EventGroup, trigger: HTMLElement): void {
    if (this.previewEvents !== undefined) {
      this.dispatchEvent(
        new CustomEvent("timeline-event-selected", {
          detail: { event: group.event },
          bubbles: true,
          composed: true,
        }),
      );
      return;
    }
    this._sheetTrigger = trigger;
    this._sheetGroup = group.events;
    this._sheetTogether = group.together === true;
    this._sheetPhotoUids = new Set();
    this._sheetSessionCats = null;
    this._loadEventDetail(group.event.uid);
  }

  private _onEventRequested = (event: CustomEvent<{ uid: string }>): void => {
    this._loadEventDetail(event.detail.uid);
  };

  private _onSamplesRetryRequested = (): void => {
    const uid = this._sheetSummary?.uid;
    if (uid) this._loadEventDetail(uid);
  };

  private _closeSheet = (): void => {
    const message = reviewSummaryMessage(this._sheetPhotoUids.size, this._locale());
    this._sheetSummary = null;
    this._sheetSamples = null;
    this._sheetSceneSubjects = [];
    this._sheetSessionCats = null;
    this._sheetSamplesFailed = false;
    this._sheetGroup = [];
    this._sheetTogether = false;
    this._sheetPhotoUids = new Set();
    this._sheetTrigger?.focus();
    this._sheetTrigger = null;
    if (message) this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  };

  private _joinOutbox(outbox: EntryOutbox): void {
    if (outbox === this._outbox) return;
    this._unsubscribeOutbox?.();
    this._outbox = outbox;
    this._unsubscribeOutbox = outbox.subscribe((event) => this._onOutbox(event));
  }

  /** An answer Kibble refused for good: say so once, then show what Kibble really has. */
  private _onOutbox(event: OutboxEvent<Delivery>): void {
    const outbox = this._outbox;
    const uid = this._sheetSummary?.uid;
    if (event.type !== "dropped" || !outbox || !uid) return;
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: describeDrops(outbox.drops) }, bubbles: true, composed: true }));
    outbox.clearDrops();
    this._loadEventDetail(uid, true);
  }

  /** A photo answered in the viewer: shown at once, saved by the outbox (which keeps retrying). */
  private _onSampleAnswer = (event: CustomEvent<{ sampleUid: string; label: string }>): void => {
    const { sampleUid, label } = event.detail;
    if (!this._outbox) return;
    this._outbox.enqueue({ kind: "photo", sampleUid, label });
    this._sheetPhotoUids.add(sampleUid);
    if (this._sheetSamples) this._sheetSamples = this._sheetSamples.map((item) => (item.uid === sampleUid ? answeredSample(item, label) : item));
  };

  /** "Who ate?" answered in the sheet: the question goes away at once, the outbox saves it. */
  private _onAteChosen = (event: CustomEvent<AteChosenDetail>): void => {
    const { visitUid, ate } = event.detail;
    if (!this._outbox) return;
    this._outbox.enqueue({ kind: "ate", visitUid, ate });
    if (this._sheetSummary?.uid === visitUid) this._sheetSummary = { ...this._sheetSummary, needs_ate: false };
  };

  private _loadOlder = (): void => {
    this._timelineFeed.loadMore(this.hass, this._entryId, this._config?.limit ?? DEFAULT_LIMIT);
  };

  private _retryTimeline = (): void => {
    this._timelineFeed.refresh(this.hass, this._entryId, this._config?.limit ?? DEFAULT_LIMIT);
  };

  static styles = css`
    :host {
      display: block;
      --kibble-text-caption: 13px;
      --kibble-text-body: 15px;
    }
    ha-card {
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      --kibble-tl-accent: var(--kibble-feed, #de8a3a);
      --kibble-tl-accent-ink: #ffffff;
    }
    ha-card[data-mode="fountain"] {
      --kibble-tl-accent: #0284c7;
      --kibble-tl-accent-ink: #ffffff;
    }
    .container {
      container-type: inline-size;
      padding: 0 0 12px;
      min-width: 0;
    }
    .card-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    }
    .card-header.no-title {
      justify-content: stretch;
    }
    .label {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: var(--primary-text-color);
    }
    .filters {
      display: inline-grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 3px;
      padding: 3px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      border: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    }
    .filters-full {
      display: grid;
      width: 100%;
    }
    .filter-btn {
      appearance: none;
      min-height: 32px;
      padding: 0 11px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--secondary-text-color);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease;
    }
    .filter-btn[aria-pressed="true"] {
      background: var(--kibble-tl-accent);
      color: var(--kibble-tl-accent-ink);
    }
    .filter-btn:hover:not([aria-pressed="true"]) {
      color: var(--primary-text-color);
    }
    .filter-btn:focus-visible {
      outline: 2px solid var(--kibble-tl-accent);
      outline-offset: 2px;
    }
    .summary-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    }
    .cat-pill {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 34px;
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 12.5px;
      line-height: 1.2;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease;
    }
    .cat-pill:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .cat-pill.active {
      border-color: var(--cat-color);
      background: color-mix(in srgb, var(--cat-color) 16%, transparent);
    }
    .cat-pill:focus-visible {
      outline: 2px solid var(--kibble-tl-accent);
      outline-offset: 2px;
    }
    .cat-pill-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--cat-color);
      flex: 0 0 auto;
    }
    .cat-pill-name {
      font-weight: 700;
      color: var(--cat-color);
    }
    .cat-pill-stats {
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .preview-review-bar {
      appearance: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: calc(100% - 32px);
      margin: 12px 16px 2px;
      padding: 10px 13px;
      border-radius: 12px;
      border: 1px solid color-mix(in srgb, var(--kibble-tl-accent) 34%, transparent);
      background: color-mix(in srgb, var(--kibble-tl-accent) 11%, transparent);
      color: var(--primary-text-color);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .preview-review-bar:hover {
      background: color-mix(in srgb, var(--kibble-tl-accent) 16%, transparent);
    }
    .preview-review-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 13px;
      min-width: 0;
    }
    .preview-review-copy span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .preview-review-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 26px;
      height: 26px;
      padding: 0 8px;
      border-radius: 999px;
      background: var(--kibble-tl-accent);
      color: var(--kibble-tl-accent-ink);
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      flex: 0 0 auto;
    }
    .volume-badge {
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.13);
      border-radius: 999px;
      padding: 2px 8px;
      white-space: nowrap;
    }
    .review-entry {
      margin: 12px 16px 4px;
    }
    .empty {
      margin: 0;
      padding: 24px 16px;
      color: var(--secondary-text-color);
      font-size: var(--kibble-text-body);
    }
    .error {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: 8px 16px;
      padding: 10px 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
      color: var(--error-color, #db4437);
      font-size: var(--kibble-text-body);
    }
    .error button {
      flex: 0 0 auto;
      border: 1px solid currentColor;
      background: none;
      color: inherit;
      border-radius: 8px;
      padding: 6px 10px;
      font: inherit;
      cursor: pointer;
      min-height: 36px;
    }
    .error button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    /* The rail scrolls inside itself by default -- railStyle's own inline max-height (a real
       bounded cap unless a caller opts out with max_height: none) is what actually turns this
       into a scroll container; overflow/scrollbar rules here just style that container once it
       is one. */
    .rail-wrap {
      position: relative;
    }
    .rail {
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      scrollbar-color: var(--divider-color) transparent;
    }
    .rail::-webkit-scrollbar {
      width: 6px;
    }
    .rail::-webkit-scrollbar-thumb {
      background: var(--divider-color);
      border-radius: 3px;
    }
    /* A soft hint that there is more above/below than the current scroll position shows --
       never blocks a tap (pointer-events: none), never fights the sticky day heading for
       attention (same background colour, so the seam between them is invisible). */
    .edge-fade {
      position: absolute;
      left: 0;
      right: 0;
      height: 28px;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.15s ease;
    }
    .edge-fade-top {
      top: 0;
      background: linear-gradient(to bottom, var(--ha-card-background, var(--card-background-color, #fff)), transparent);
    }
    .edge-fade-bottom {
      bottom: 0;
      background: linear-gradient(to top, var(--ha-card-background, var(--card-background-color, #fff)), transparent);
    }
    .edge-fade.visible {
      opacity: 1;
    }
    .day-label {
      position: sticky;
      top: 0;
      z-index: 1;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      padding: 18px 16px 8px 96px;
      font-size: var(--kibble-text-caption);
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .day-items {
      position: relative;
      margin-left: 96px;
      border-left: 2px solid var(--divider-color);
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 2px 0;
    }
    .row {
      position: relative;
      padding: 0 16px 0 22px;
    }
    @media (prefers-reduced-motion: no-preference) {
      .row-enter {
        animation: kibble-row-enter 420ms cubic-bezier(0.2, 0.7, 0.3, 1);
      }
    }
    @keyframes kibble-row-enter {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .time {
      position: absolute;
      left: -96px;
      width: 80px;
      padding-top: 2px;
      text-align: right;
      font-size: var(--kibble-text-caption);
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }
    .dot-col {
      position: absolute;
      left: -7px;
      top: 6px;
    }
    .dot {
      display: block;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--dot-color);
      box-shadow: 0 0 0 3px var(--ha-card-background, var(--card-background-color, #fff));
    }
    .content {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    /* The title and Review chip keep 48 px touch targets, but the negative block margin lets the
     * visible text sit exactly where a normal row's title does (top-aligned with its time). */
    .together-heading {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      margin-block: -14px;
    }
    .together-open {
      display: flex;
      align-items: center;
      flex: 1 1 auto;
      gap: 8px;
      min-width: 0;
      min-height: 48px;
      padding: 0;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .title-open {
      display: block;
      width: 100%;
      border: 0;
      margin: 0;
      padding: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
      min-height: 48px;
    }
    .title-open:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    /* A visit nobody has named: the question is the row's action, so it looks like one. */
    .title-open.asks .title-line {
      display: inline-flex;
      flex-wrap: nowrap;
      gap: 4px;
      padding: 8px 4px 8px 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .ask-chevron {
      display: flex;
      font-size: 20px;
      color: var(--secondary-text-color);
    }
    .title-line {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .title {
      font-size: var(--kibble-text-body);
      font-weight: 600;
      color: var(--primary-text-color);
      overflow-wrap: anywhere;
    }
    .cat-name {
      font-weight: 700;
    }
    .count-badge {
      font-size: var(--kibble-text-caption);
      font-weight: 500;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
      border-radius: 999px;
      padding: 2px 10px;
    }
    .meta {
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .live-badge {
      position: relative;
      width: 12px;
      height: 12px;
      flex: none;
    }
    .live-core {
      position: absolute;
      inset: 2px;
      border-radius: 50%;
      background: var(--dot-color);
    }
    .live-pulse {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 1.5px solid var(--dot-color);
      opacity: 0;
    }
    @media (prefers-reduced-motion: no-preference) {
      .live-pulse {
        animation: kibble-pulse-ring 1.8s ease-out infinite;
      }
    }
    @keyframes kibble-pulse-ring {
      0% {
        transform: scale(0.7);
        opacity: 0.7;
      }
      100% {
        transform: scale(2);
        opacity: 0;
      }
    }
    .media {
      display: flex;
      gap: 10px;
      margin-top: 4px;
      padding-bottom: 14px;
    }
    .media-eat {
      align-items: stretch;
    }
    .photo-tile {
      position: relative;
      flex: none;
      padding: 0;
      border: none;
      border-radius: 8px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .clip-badge {
      position: absolute;
      left: 4px;
      bottom: 4px;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      display: grid;
      place-items: center;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 14px;
      pointer-events: none;
    }
    span.photo-tile {
      cursor: default;
    }
    .photo-visit {
      width: 78px;
      height: 78px;
    }
    .photo-third {
      width: 30%;
      max-width: 120px;
      aspect-ratio: 1;
    }
    .neutral-icon {
      width: 60%;
      height: 60%;
      color: color-mix(in srgb, var(--primary-text-color) 40%, transparent);
    }
    .compare-pair {
      display: flex;
      gap: 8px;
      min-width: 0;
    }
    .compare-third {
      flex: 1 1 auto;
    }
    .compare-full {
      flex: 1 1 auto;
      width: 100%;
    }
    .compare-tile {
      position: relative;
      flex: 1 1 0;
      height: 130px;
      padding: 0;
      border: none;
      border-radius: 8px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      cursor: pointer;
    }
    .compare-full .compare-tile {
      height: 150px;
    }
    .compare-tile kibble-image {
      width: 100%;
      height: 100%;
    }
    .compare-label {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
    }
    .photo-tile:focus-visible,
    .compare-tile:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .sentinel {
      height: 1px;
      width: 100%;
    }
    .loading-more {
      margin: 0;
      padding: 10px 16px 2px;
      text-align: center;
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
    }
    @container (max-width: 440px) {
      .card-header {
        padding: 12px 14px 10px;
      }
      .summary-strip {
        padding: 9px 14px;
      }
      .day-label {
        padding-left: 74px;
      }
      .day-items {
        margin-left: 74px;
      }
      .row {
        padding: 0 14px 0 18px;
      }
      .time {
        left: -74px;
        width: 60px;
        font-size: 12px;
      }
      .photo-third {
        max-width: 92px;
      }
      .compare-tile {
        height: 108px;
      }
    }
    @container (max-width: 340px) {
      .day-label {
        padding-left: 64px;
      }
      .day-items {
        margin-left: 64px;
      }
      .time {
        left: -64px;
        width: 52px;
        font-size: 11px;
      }
      .compare-tile {
        height: 92px;
      }
    }
  `;
}

customElements.define("kibble-timeline-card", KibbleTimelineCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "kibble-timeline-card",
  name: "Kibble Timeline",
  description: "Today's feeds and who's been by, one calm list, newest first, with real photos.",
  preview: true,
});

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
  }
  interface HTMLElementTagNameMap {
    "kibble-timeline-card": KibbleTimelineCard;
  }
}
