/** Dev harness bootstrap. Reads `?card=hero|timeline|cats|schedule&scenario=idle|dispensing|unreachable&fixture=default|multicat-a|multicat-b|multicat-c|review|review-empty`
 * &theme=light|dark&width=<px>&height=<px>&name=<text>&limit=<n>&hopper1=<level>&hopper2=
 * <level>&single=<0|1>&food1=<text>&food2=<text>` from the URL, mounts one real card against
 * the mock hass, and sets `window.__kibbleReady` once it has actually finished rendering so
 * the screenshot script is not guessing with a fixed delay. `card` defaults to `hero`; `scenario` only affects the hero.
 * The multi-cat fixtures exercise the e2060 review, confirmed companions, and the one-cat case.
 * `hopper1`/`hopper2`/`single`/`food1`/`food2` (hero only) force the point sensors
 * (`empty`/`low`/`ok`/`unknown`), the divider switch, and hopper food names on top of the
 * chosen scenario. `unknown` maps to `unavailable`, matching a real MCU that has not reported.
 * `single=1` switches the divider off (undivided mode).
 * `schedule=divider|mixed|skipping|single` (hero and schedule card) swaps the schedule table: `skipping` has a feed skipping two, `single` is the same three feeds as one bin holds them (use with `single=1`), `divider` (the default) is the
 * live 00:00 and 12:00 feeds at 0 + 3 portions, `mixed` shows every row shape the per-hopper
 * editor draws. `schedule_fail=1` makes every `kibble.schedule_*` call reject, to see the
 * editor's error line. Every `callService` is also recorded on `window.__kibbleCalls`.
 */

import "../dist/kibble-card.js";
import type { HomeAssistant, KibbleCardConfig, KibbleCatsCardConfig, KibbleScheduleCardConfig, KibbleTimelineCardConfig } from "../src/types";
import { createMockHass, DEVICE_ID } from "./mock-hass";
import { resolveKibbleEntities } from "../src/lib/resolve-entities";
import { SCHEDULE_FIXTURES, scheduleState, type HarnessFixture, type ScenarioName, type ScheduleFixtureName } from "./fixtures";
import type { HomeAssistantConnection, LearningPhase, LearningStatus } from "../src/types";

declare global {
  interface Window {
    __kibbleReady?: boolean;
  }
}

type CardName = "hero" | "timeline" | "cats" | "schedule";

const TAG_FOR_CARD: Record<CardName, string> = {
  hero: "kibble-card",
  timeline: "kibble-timeline-card",
  cats: "kibble-cats-card",
  schedule: "kibble-schedule-card",
};

interface MountedCardElement extends HTMLElement {
  hass: HomeAssistant;
  setConfig: (config: KibbleCardConfig | KibbleTimelineCardConfig | KibbleCatsCardConfig | KibbleScheduleCardConfig) => void;
  updateComplete: Promise<unknown>;
}

function configFor(card: CardName, params: URLSearchParams, name: string | undefined): KibbleCardConfig | KibbleTimelineCardConfig | KibbleCatsCardConfig | KibbleScheduleCardConfig {
  if (card === "schedule") return { type: "custom:kibble-schedule-card", device_id: DEVICE_ID };
  if (card === "timeline") {
    const config: KibbleTimelineCardConfig = { type: "custom:kibble-timeline-card", device_id: DEVICE_ID };
    if (name) config.name = name;
    const limit = params.get("limit");
    if (limit) config.limit = Number(limit);
    return config;
  }
  if (card === "cats") {
    const config: KibbleCatsCardConfig = { type: "custom:kibble-cats-card", device_id: DEVICE_ID };
    if (name) config.name = name;
    return config;
  }
  const config: KibbleCardConfig = { type: "custom:kibble-card", device_id: DEVICE_ID };
  if (name) config.name = name;
  const settingsHash = params.get("settings_hash");
  if (settingsHash) config.settings_hash = settingsHash;
  const scheduleHash = params.get("schedule_hash");
  if (scheduleHash) config.schedule_hash = scheduleHash;
  return config;
}

/** Forces `hopper1`/`hopper2`'s raw point-sensor state, `single`'s divider switch, and
 * `food1`/`food2`'s food-name text state on top of whatever `scenario` already set, entirely
 * independent of which scenario is active -- lets a screenshot session reach any hopper/mode
 * combination without a dedicated fixture per combination. A no-op for any param that's
 * absent, and a no-op entirely for cards other than the hero (the only card with hopper
 * entities at all). `single=1` switches the divider off (single/undivided mode); anything
 * else, including absent, leaves the scenario's own divider state alone. */
function applyHopperOverrides(hass: HomeAssistant, params: URLSearchParams): void {
  const resolved = resolveKibbleEntities(hass.entities, DEVICE_ID);
  const levelOverrides: Array<[string | undefined, string | null]> = [
    [resolved.hopperLevel1, params.get("hopper1")],
    [resolved.hopperLevel2, params.get("hopper2")],
  ];
  for (const [entityId, requested] of levelOverrides) {
    if (!entityId || !requested || !hass.states[entityId]) continue;
    const value = requested === "unknown" ? "unavailable" : requested;
    hass.states[entityId] = { ...hass.states[entityId], state: value };
  }
  const single = params.get("single");
  if (single !== null && resolved.hopperDivider && hass.states[resolved.hopperDivider]) {
    const isSingle = single === "1" || single === "true";
    hass.states[resolved.hopperDivider] = { ...hass.states[resolved.hopperDivider], state: isSingle ? "off" : "on" };
  }
  const foodOverrides: Array<[string | undefined, string | null]> = [
    [resolved.hopperFood1, params.get("food1")],
    [resolved.hopperFood2, params.get("food2")],
  ];
  for (const [entityId, requested] of foodOverrides) {
    if (!entityId || requested === null || !hass.states[entityId]) continue;
    hass.states[entityId] = { ...hass.states[entityId], state: requested };
  }
  const schedule = params.get("schedule");
  if (resolved.schedule && hass.states[resolved.schedule] && (schedule === "divider" || schedule === "mixed" || schedule === "skipping" || schedule === "single")) {
    const name: ScheduleFixtureName = schedule;
    hass.states[resolved.schedule] = { ...scheduleState(SCHEDULE_FIXTURES[name]), entity_id: resolved.schedule };
  }
}

/** `bowl=<portions>|unknown` sets the food-in-bowl reading on top of the scenario's own. */
function applyBowlOverride(hass: HomeAssistant, params: URLSearchParams): void {
  const requested = params.get("bowl");
  const id = resolveKibbleEntities(hass.entities, DEVICE_ID).bowlPortions;
  if (requested === null || !id || !hass.states[id]) return;
  hass.states[id] = { ...hass.states[id], state: requested };
}

/** `alert=fallback|missed|short|all` turns on the feeder's Problem sensor (and its Clear alerts
 * button) with the matching alerts, so the hero's alert strip can be seen without a real fault.
 * The meal sentences use the same attribute shape the integration sends. */
function applyFeederAlerts(hass: HomeAssistant, params: URLSearchParams): void {
  const which = params.get("alert");
  if (!which) return;
  const base = "plant_room_cat_feeder";
  const problem = `binary_sensor.${base}_problem`;
  const clear = `button.${base}_clear_alerts`;
  const missed = { code: "meal_missed", time: "00:00", label: "12:00 AM", amount_l: 2, amount_r: 4, portions: 6, dispensed: null };
  const short = { code: "meal_short", time: "18:00", label: "6:00 PM", amount_l: 3, amount_r: 3, portions: 6, dispensed: 3 };
  const alerts: string[] = [];
  const meals: unknown[] = [];
  if (which === "fallback" || which === "all") alerts.push("fallback_mode");
  if (which === "missed" || which === "all") { alerts.push("meal_missed"); meals.push(missed); }
  if (which === "short" || which === "all") { alerts.push("meal_short"); meals.push(short); }
  const device_id = DEVICE_ID;
  hass.entities[problem] = { entity_id: problem, device_id, disabled_by: null, translation_key: "feeder_problem" };
  hass.entities[clear] = { entity_id: clear, device_id, disabled_by: null, translation_key: "feeder_clear_alerts" };
  const now = new Date().toISOString();
  hass.states[problem] = {
    entity_id: problem,
    state: "on",
    attributes: { device_class: "problem", alerts, meals, ...(meals[0] ? { meal: meals[0] } : {}) },
    last_changed: now,
    last_updated: now,
  };
  hass.states[clear] = { entity_id: clear, state: "unknown", attributes: {}, last_changed: now, last_updated: now };
}

/** Renders `hass-notification` (the labelling sheet's one closing toast, ux-spec.md section
 * A.8) as a fixed bottom banner so a screenshot session can capture it -- real Home Assistant
 * owns this UI itself; the harness has no chrome of its own to show it, so this stands in.
 * Never auto-dismisses (a screenshot tool needs it to hold still, not race a timer); a second
 * toast while one is already showing just replaces the text, matching "one toast per session"
 * closing behaviour. */
function setupToastListener(): void {
  let toastEl: HTMLDivElement | null = null;
  window.addEventListener("hass-notification", (event) => {
    const message = (event as CustomEvent<{ message: string }>).detail.message;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "kibble-harness-toast";
      toastEl.style.cssText = [
        "position:fixed",
        "left:50%",
        "bottom:24px",
        "transform:translateX(-50%)",
        "max-width:92vw",
        "padding:12px 20px",
        "border-radius:10px",
        "background:#212121",
        "color:#fff",
        "font:500 14px/1.4 system-ui,sans-serif",
        "box-shadow:0 4px 16px rgba(0,0,0,0.35)",
        "z-index:5000",
        "text-align:center",
      ].join(";");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
  });
}

function learningStatus(phase: LearningPhase): LearningStatus {
  const now = Math.floor(Date.now() / 1000);
  const working = phase === "learning" || phase === "rechecking";
  return {
    state: phase,
    pending: phase === "idle" ? 0 : 12,
    done: phase === "rechecking" ? 340 : null,
    total: phase === "rechecking" ? 1400 : null,
    starts_at: phase === "waiting" ? now + 90 : null,
    retry_at: phase === "retrying" ? now + 30 : null,
    started: working ? now - 20 : null,
    last: { finished: now - 600, duration: 95, answers: 14, learned: { Kitty: 6, Pancake: 5 }, renamed: 3, rechecked: 1400 },
    error: phase === "retrying" ? "Training did not finish" : null,
  };
}

/** `learning=<phase>` scripts what `kibble/learning/subscribe` tells the cards: one fixed phase
 * (idle, waiting, rechecking, learning, retrying), or `walk` to step through them every 4 s. */
function scriptedLearning(script: string): HomeAssistantConnection {
  const walk: LearningPhase[] = ["waiting", "rechecking", "learning", "retrying", "idle"];
  return {
    subscribeMessage: async <T>(callback: (message: T) => void) => {
      const send = (phase: LearningPhase): void => callback({ learning: learningStatus(phase) } as T);
      if (script !== "walk") {
        setTimeout(() => send(script as LearningPhase), 50);
        return async () => {};
      }
      let step = 0;
      setTimeout(() => send(walk[0]!), 50);
      const timer = setInterval(() => send(walk[++step % walk.length]!), 4000);
      return async () => clearInterval(timer);
    },
  };
}

async function main(): Promise<void> {
  const params = new URLSearchParams(location.search);
  const card = (params.get("card") ?? "hero") as CardName;
  const scenario = (params.get("scenario") ?? "idle") as ScenarioName;
  const fixtureParam = params.get("fixture");
  const harnessFixture: HarnessFixture =
    fixtureParam === "multicat-a" || fixtureParam === "multicat-b" || fixtureParam === "multicat-c" || fixtureParam === "review" || fixtureParam === "review-empty" || fixtureParam === "mixed" ? fixtureParam : "default";
  const theme = params.get("theme") ?? "light";
  const width = Number(params.get("width") ?? "400");
  const heightParam = params.get("height");
  const height = heightParam ? Number(heightParam) : null;
  const name = params.get("name") ?? undefined;
  const settingsOpen = params.get("settings_open") === "true";

  document.documentElement.classList.toggle("dark", theme === "dark");
  setupToastListener();

  const container = document.getElementById("container");
  if (!container) throw new Error("missing #container");
  container.style.width = `${width}px`;
  container.style.height = height ? `${height}px` : "auto";

  const tag = TAG_FOR_CARD[card];
  await customElements.whenDefined(tag);
  const element = document.createElement(tag) as MountedCardElement;
  element.setConfig(configFor(card, params, name));
  const hass = createMockHass(scenario, () => {
    element.hass = { ...hass };
  }, harnessFixture);
  applyHopperOverrides(hass, params);
  applyBowlOverride(hass, params);
  applyFeederAlerts(hass, params);
  // Switches for the review screens, to see each state without a real fault: `slow=<ms>` holds
  // back every page of photos, `page_fail=<n>` refuses the first n pages, `save_fail=<n>` refuses
  // the first n answers (they wait and retry on their own), `drop=1` refuses the next answer for
  // good (its photo is gone), and `learning=<phase|walk>` scripts the learning line.
  const slowMs = Number(params.get("slow") ?? "0");
  let pageFailuresLeft = Number(params.get("page_fail") ?? "0");
  let saveFailuresLeft = Number(params.get("save_fail") ?? "0");
  let dropNext = params.get("drop") === "1";
  const callWS = hass.callWS;
  if (callWS) {
    hass.callWS = async (message) => {
      if (message.type === "kibble/review/photos" || message.type === "kibble/review/doubts") {
        if (slowMs > 0) await new Promise((resolve) => setTimeout(resolve, slowMs));
        if (pageFailuresLeft > 0) {
          pageFailuresLeft--;
          throw { code: "unknown_error", message: "The harness refused this page" };
        }
      }
      if (message.type === "kibble/sample/label" || message.type === "kibble/session/ate") {
        if (dropNext) {
          dropNext = false;
          throw { code: "not_found", message: "The harness says this photo is gone" };
        }
        if (saveFailuresLeft > 0) {
          saveFailuresLeft--;
          throw { code: "unknown_error", message: "The harness refused this save" };
        }
      }
      return callWS(message);
    };
  }
  const learning = params.get("learning");
  if (learning) hass.connection = scriptedLearning(learning);
  if (params.get("schedule_fail") === "1") {
    const callService = hass.callService;
    hass.callService = async (domain, service, data, target) => {
      if (domain === "kibble" && service.startsWith("schedule_")) {
        // Recorded like any call, but never applied: a refused write changes nothing.
        (window.__kibbleCalls ??= []).push({ domain, service, data: structuredClone(data ?? {}), target });
        throw { code: "service_validation_error", message: "Schedule writes are turned off in the Kibble integration options" };
      }
      return callService(domain, service, data, target);
    };
  }
  element.hass = hass;
  container.appendChild(element);

  await element.updateComplete;
  // Hero-only: opens the settings dialog (dish before/after, per-hopper feed, etc.) on load, so
  // a screenshot session can land straight on it instead of scripting a click on the gear.
  if (card === "hero" && settingsOpen) {
    element.shadowRoot?.querySelector<HTMLButtonElement>(".gear-button")?.click();
    await element.updateComplete;
  }
  await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  window.__kibbleReady = true;
}

void main();
