/** Pure entity-role resolution: turn "a Kibble device_id" into the concrete entity_ids the card
 * needs, without the user ever typing an entity id. Matches on `translation_key` first (the
 * stable, name-independent identifier the integration assigns each entity role) and falls back
 * to an entity_id suffix so the card keeps working against older registry snapshots or fixtures
 * that omit translation_key. Disabled registry entries are skipped entirely: they carry no live
 * state, so surfacing them would just produce a control that can never read or write anything.
 */

import type { EntityRegistryEntry } from "../types";

export interface CatPresence {
  entityId: string;
  name: string;
}

export interface KibbleEntities {
  deviceId: string;
  camera?: string;
  feeding?: string;
  eating?: string;
  bowlFill?: string;
  hopperLevel1?: string;
  hopperLevel2?: string;
  /** `hopper_N_remaining`: the "mark hopper full" feature's derived portions-left sensor, only
   * present once that feature and its learned capacity exist. */
  hopperRemaining1?: string;
  hopperRemaining2?: string;
  markFullHopper1?: string;
  markFullHopper2?: string;
  markFullBoth?: string;
  /** `switch.*_hopper_divider`: off means the divider is out and the feeder has one hopper. */
  hopperDivider?: string;
  /** `text.*_hopper_1_food` / `_hopper_2_food`: the operator's own name for what's in each
   * hopper, local to HA and never written to the feeder. Meaningful in dual mode only -- a
   * single, undivided bin has nothing to name. */
  hopperFood1?: string;
  hopperFood2?: string;
  desiccantDays?: string;
  schedule?: string;
  feedButton?: string;
  feedButtonHopper1?: string;
  feedButtonHopper2?: string;
  cancelFeedButton?: string;
  /** `button.<feeder>_call_cats`: plays the feed cue on demand ("call the cats"), LibreFeed-only. */
  callCatsButton?: string;
  feedAmount?: string;
  feedAmountHopper1?: string;
  feedAmountHopper2?: string;
  cloudSwitch?: string;
  /** `select.<feeder>_stack`: which userland the feeder boots (Petkit stack / LibreFeed). */
  stackSelect?: string;
  cloudConnection?: string;
  nightVisionSwitch?: string;
  timeDisplaySwitch?: string;
  statusLedSwitch?: string;
  microphoneSwitch?: string;
  lastSeenPet?: string;
  catPresence: CatPresence[];
  dishBefore?: string;
  dishAfter?: string;
  speaker?: string;
  wifiNetwork?: string;
  lastDetection?: string;
  detectionsToday?: string;
  lastDetectionImage?: string;
  /** `switch.<feeder>_detection_overlay`: draws the feeder's own live detection boxes over the
   * hero's video, gating both the overlay itself and `kibble-live-hero`'s poll of
   * `kibble/vision/last` -- off (or missing, e.g. the vendor stack) means neither happens. */
  detectionOverlaySwitch?: string;
  /** `binary_sensor.<feeder>_problem`: on while the feeder runs its backup software, or a
   * scheduled meal was missed or came out short; attribute `alerts` lists which. */
  problem?: string;
  /** `button.<feeder>_clear_alerts`: acknowledges missed/short meal alerts. */
  clearAlertsButton?: string;
}

interface RoleRule {
  domain: string;
  translationKeys: string[];
  idSuffixes: string[];
}

type RuleRole = Exclude<keyof KibbleEntities, "deviceId" | "catPresence" | "camera" | "speaker">;

const RULES: Record<RuleRole, RoleRule> = {
  feeding: { domain: "binary_sensor", translationKeys: ["feeding"], idSuffixes: ["_feeding"] },
  eating: { domain: "binary_sensor", translationKeys: ["eating"], idSuffixes: ["_eating"] },
  bowlFill: { domain: "sensor", translationKeys: ["bowl_fill", "bowl_fill_1"], idSuffixes: ["_bowl_fill", "_bowl_fill_1", "_bowl_fill_hopper_1"] },
  hopperLevel1: { domain: "sensor", translationKeys: ["hopper_1_level"], idSuffixes: ["_hopper_1_level"] },
  hopperLevel2: { domain: "sensor", translationKeys: ["hopper_2_level"], idSuffixes: ["_hopper_2_level"] },
  hopperRemaining1: { domain: "sensor", translationKeys: ["hopper_1_remaining"], idSuffixes: ["_hopper_1_remaining"] },
  hopperRemaining2: { domain: "sensor", translationKeys: ["hopper_2_remaining"], idSuffixes: ["_hopper_2_remaining"] },
  markFullHopper1: { domain: "button", translationKeys: ["hopper_1_full"], idSuffixes: ["_hopper_1_full"] },
  markFullHopper2: { domain: "button", translationKeys: ["hopper_2_full"], idSuffixes: ["_hopper_2_full"] },
  markFullBoth: { domain: "button", translationKeys: ["hopper_full"], idSuffixes: ["_hopper_full"] },
  hopperDivider: { domain: "switch", translationKeys: ["hopper_divider"], idSuffixes: ["_hopper_divider"] },
  hopperFood1: { domain: "text", translationKeys: ["hopper_1_food"], idSuffixes: ["_hopper_1_food"] },
  hopperFood2: { domain: "text", translationKeys: ["hopper_2_food"], idSuffixes: ["_hopper_2_food"] },
  desiccantDays: { domain: "sensor", translationKeys: ["desiccant_days", "desiccant_left"], idSuffixes: ["_desiccant_days", "_desiccant_left"] },
  schedule: { domain: "sensor", translationKeys: ["schedule"], idSuffixes: ["_schedule"] },
  feedButton: { domain: "button", translationKeys: ["feed"], idSuffixes: ["_feed"] },
  feedButtonHopper1: { domain: "button", translationKeys: ["feed_hopper_1"], idSuffixes: ["_feed_hopper_1"] },
  feedButtonHopper2: { domain: "button", translationKeys: ["feed_hopper_2"], idSuffixes: ["_feed_hopper_2"] },
  cancelFeedButton: { domain: "button", translationKeys: ["cancel_feed"], idSuffixes: ["_cancel_feed"] },
  callCatsButton: { domain: "button", translationKeys: ["call_cats"], idSuffixes: ["_call_cats"] },
  feedAmount: { domain: "number", translationKeys: ["feed_amount"], idSuffixes: ["_feed_amount"] },
  feedAmountHopper1: { domain: "number", translationKeys: ["feed_amount_hopper_1"], idSuffixes: ["_feed_amount_hopper_1"] },
  feedAmountHopper2: { domain: "number", translationKeys: ["feed_amount_hopper_2"], idSuffixes: ["_feed_amount_hopper_2"] },
  cloudSwitch: { domain: "switch", translationKeys: ["cloud", "petkit_cloud"], idSuffixes: ["_cloud", "_petkit_cloud"] },
  stackSelect: { domain: "select", translationKeys: ["stack"], idSuffixes: ["_stack"] },
  cloudConnection: { domain: "sensor", translationKeys: ["cloud_connection"], idSuffixes: ["_cloud_connection"] },
  nightVisionSwitch: { domain: "switch", translationKeys: ["night", "night_vision"], idSuffixes: ["_night", "_night_vision"] },
  timeDisplaySwitch: { domain: "switch", translationKeys: ["time_display"], idSuffixes: ["_video_timestamp_overlay", "_time_display"] },
  statusLedSwitch: { domain: "switch", translationKeys: ["light", "status_led"], idSuffixes: ["_light", "_status_led"] },
  microphoneSwitch: { domain: "switch", translationKeys: ["microphone"], idSuffixes: ["_microphone"] },
  lastSeenPet: { domain: "sensor", translationKeys: ["last_seen_pet"], idSuffixes: ["_last_seen_pet"] },
  dishBefore: { domain: "image", translationKeys: ["dish_before"], idSuffixes: ["_dish_before"] },
  dishAfter: { domain: "image", translationKeys: ["dish_after"], idSuffixes: ["_dish_after"] },
  wifiNetwork: { domain: "sensor", translationKeys: ["wifi_network", "wifi", "rssi"], idSuffixes: ["_wifi_network", "_wifi", "_rssi"] },
  lastDetection: { domain: "sensor", translationKeys: ["last_detection"], idSuffixes: ["_last_detection"] },
  detectionsToday: { domain: "sensor", translationKeys: ["detections_today"], idSuffixes: ["_detections_today"] },
  lastDetectionImage: { domain: "image", translationKeys: ["last_detection"], idSuffixes: ["_last_detection"] },
  problem: { domain: "binary_sensor", translationKeys: ["feeder_problem"], idSuffixes: ["_problem"] },
  clearAlertsButton: { domain: "button", translationKeys: ["feeder_clear_alerts"], idSuffixes: ["_clear_alerts"] },
  detectionOverlaySwitch: { domain: "switch", translationKeys: ["detection_overlay"], idSuffixes: ["_detection_overlay"] },
};

function domainOf(entityId: string): string {
  return entityId.slice(0, entityId.indexOf("."));
}

function objectIdOf(entityId: string): string {
  return entityId.slice(entityId.indexOf(".") + 1);
}

function matchesRule(entry: EntityRegistryEntry, rule: RoleRule): boolean {
  if (domainOf(entry.entity_id) !== rule.domain) return false;
  if (entry.translation_key && rule.translationKeys.includes(entry.translation_key)) return true;
  const objectId = objectIdOf(entry.entity_id);
  return rule.idSuffixes.some((suffix) => objectId.endsWith(suffix));
}

function catDisplayName(entry: EntityRegistryEntry): string {
  const raw = entry.name ?? entry.original_name;
  if (raw) {
    return raw.replace(/\s+present$/i, "").trim() || raw;
  }
  const objectId = objectIdOf(entry.entity_id);
  const slug = objectId.replace(/_present$/, "");
  const lastWord = slug.split("_").filter(Boolean).pop();
  if (!lastWord) return "Cat";
  return lastWord[0]!.toUpperCase() + lastWord.slice(1);
}

function isCatPresenceEntry(entry: EntityRegistryEntry): boolean {
  if (domainOf(entry.entity_id) !== "binary_sensor") return false;
  if (entry.translation_key === "present" || entry.translation_key?.endsWith("_present")) return true;
  return objectIdOf(entry.entity_id).endsWith("_present");
}

/** Resolve every Kibble entity role for one device from the entity registry alone. `entities`
 * is the full registry map (as HA's frontend exposes on `hass.entities`), keyed by entity_id.
 */
export function resolveKibbleEntities(
  entities: Record<string, EntityRegistryEntry>,
  deviceId: string,
): KibbleEntities {
  const result: KibbleEntities = { deviceId, catPresence: [] };
  const forDevice = Object.values(entities).filter(
    (e) => e.device_id === deviceId && !e.disabled_by,
  );

  for (const entry of forDevice) {
    if (domainOf(entry.entity_id) === "camera" && !result.camera) {
      result.camera = entry.entity_id;
      continue;
    }
    if (domainOf(entry.entity_id) === "media_player" && !result.speaker) {
      result.speaker = entry.entity_id;
      continue;
    }
    if (isCatPresenceEntry(entry)) {
      result.catPresence.push({ entityId: entry.entity_id, name: catDisplayName(entry) });
      continue;
    }
    for (const roleEntry of Object.entries(RULES) as Array<[RuleRole, RoleRule]>) {
      const [role, rule] = roleEntry;
      if (result[role]) continue;
      if (matchesRule(entry, rule)) {
        result[role] = entry.entity_id;
        break;
      }
    }
  }

  result.catPresence.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}

export interface FountainEntities {
  deviceId: string;
  camera?: string;
  cleanLevel?: string;
  wasteLevel?: string;
  waterTemp?: string;
  activity?: string;
  flowMode?: string;
  drinking?: string;
  trayInstalled?: string;
  cleanInstalled?: string;
  wasteInstalled?: string;
  childLock?: string;
  heaterSwitch?: string;
  heatingBinary?: string;
  targetTemp?: string;
  cubeDays?: string;
  flushButton?: string;
  turboFlushButton?: string;
  drainButton?: string;
  refillButton?: string;
  resetCubeButton?: string;
  resetLiftButton?: string;
  resetPumpButton?: string;
  resetWaterCalibrationButton?: string;
  cleanTankRefilledButton?: string;
  autoFlush?: string;
  autoRefill?: string;
  flushIntensity?: string;
  flushInterval?: string;
  waterChangeCycle?: string;
  cleanTankLight?: string;
  wasteTankLight?: string;
  deepCleanStart?: string;
  deepCleanConfirm?: string;
  deepCleanStop?: string;
  doNotDisturb?: string;
  drinkDetection?: string;
  statusLeds?: string;
  beeps?: string;
  autoWaterChange?: string;
  quietFrom?: string;
  quietUntil?: string;
  flowOnMinutes?: string;
  flowOffMinutes?: string;
  nextFlush?: string;
  lastRefill?: string;
  problem?: string;
  clearAlertsButton?: string;
  firmware?: string;
  microphone?: string;
  cloudSwitch?: string;
  nightVision?: string;
  timeDisplay?: string;
  socTemp?: string;
  dcVoltage?: string;
  lastSeenPet?: string;
}

type FountainRuleRole = Exclude<keyof FountainEntities, "deviceId" | "camera">;

const FOUNTAIN_RULES: Record<FountainRuleRole, RoleRule> = {
  cleanLevel: {
    domain: "sensor",
    translationKeys: ["fountain_clean_level"],
    idSuffixes: ["_clean_tank", "_fountain_clean_level"],
  },
  wasteLevel: {
    domain: "sensor",
    translationKeys: ["fountain_waste_level"],
    idSuffixes: ["_waste_tank", "_fountain_waste_level"],
  },
  waterTemp: {
    domain: "sensor",
    translationKeys: ["fountain_water_temperature"],
    idSuffixes: ["_water_temperature", "_fountain_water_temperature"],
  },
  activity: {
    domain: "sensor",
    translationKeys: ["fountain_activity"],
    idSuffixes: ["_activity", "_fountain_activity"],
  },
  flowMode: {
    domain: "select",
    translationKeys: ["fountain_flow_mode"],
    idSuffixes: ["_water_flow", "_flow_mode", "_fountain_flow_mode"],
  },
  drinking: {
    domain: "binary_sensor",
    translationKeys: ["fountain_drinking"],
    idSuffixes: ["_drinking", "_fountain_drinking"],
  },
  trayInstalled: {
    domain: "binary_sensor",
    translationKeys: ["fountain_tray_installed"],
    idSuffixes: ["_drinking_tray", "_tray_installed", "_fountain_tray_installed"],
  },
  cleanInstalled: {
    domain: "binary_sensor",
    translationKeys: ["fountain_clean_tank_installed"],
    idSuffixes: ["_clean_tank_seated", "_clean_tank_installed", "_fountain_clean_tank_installed"],
  },
  wasteInstalled: {
    domain: "binary_sensor",
    translationKeys: ["fountain_waste_tank_installed"],
    idSuffixes: ["_waste_tank_seated", "_waste_tank_installed", "_fountain_waste_tank_installed"],
  },
  childLock: {
    domain: "switch",
    translationKeys: ["fountain_child_lock"],
    idSuffixes: ["_child_lock", "_fountain_child_lock"],
  },
  heaterSwitch: {
    domain: "switch",
    translationKeys: ["fountain_heater"],
    idSuffixes: ["_water_heater", "_fountain_heater"],
  },
  heatingBinary: {
    domain: "binary_sensor",
    translationKeys: ["fountain_heating"],
    idSuffixes: ["_heating", "_fountain_heating"],
  },
  targetTemp: {
    domain: "number",
    translationKeys: ["fountain_target_temp"],
    idSuffixes: ["_target_water_temperature", "_fountain_target_temp"],
  },
  cubeDays: {
    domain: "sensor",
    translationKeys: ["fountain_cube_days"],
    idSuffixes: ["_fountain_cube_c_remaining", "_cube_days", "_fountain_cube_days"],
  },
  flushButton: {
    domain: "button",
    translationKeys: ["fountain_flush"],
    idSuffixes: ["_flush_tray", "_fountain_flush"],
  },
  turboFlushButton: {
    domain: "button",
    translationKeys: ["fountain_turbo_flush"],
    idSuffixes: ["_turbo_flush", "_fountain_turbo_flush"],
  },
  drainButton: {
    domain: "button",
    translationKeys: ["fountain_drain"],
    idSuffixes: ["_manual_tray_drain", "_fountain_drain"],
  },
  refillButton: {
    domain: "button",
    translationKeys: ["fountain_refill"],
    idSuffixes: ["_refill_tray", "_fountain_refill"],
  },
  resetCubeButton: {
    domain: "button",
    translationKeys: ["fountain_reset_cube"],
    idSuffixes: ["_reset_fountain_cube_c", "_fountain_reset_cube"],
  },
  resetLiftButton: {
    domain: "button",
    translationKeys: ["fountain_reset_lift"],
    idSuffixes: ["_reset_flowlift_valve", "_fountain_reset_lift"],
  },
  resetPumpButton: {
    domain: "button",
    translationKeys: ["fountain_reset_pump"],
    idSuffixes: ["_reset_circulation_pump", "_fountain_reset_pump"],
  },
  resetWaterCalibrationButton: {
    domain: "button",
    translationKeys: ["fountain_reset_water_calibration"],
    idSuffixes: ["_reset_water_level_calibration", "_fountain_reset_water_calibration"],
  },
  cleanTankRefilledButton: {
    domain: "button",
    translationKeys: ["fountain_clean_tank_refilled"],
    idSuffixes: ["_clean_tank_refilled", "_fountain_clean_tank_refilled"],
  },
  autoFlush: {
    domain: "switch",
    translationKeys: ["fountain_auto_flush"],
    idSuffixes: ["_auto_flush", "_fountain_auto_flush"],
  },
  autoRefill: {
    domain: "switch",
    translationKeys: ["fountain_auto_refill"],
    idSuffixes: ["_auto_refill", "_fountain_auto_refill"],
  },
  flushIntensity: {
    domain: "select",
    translationKeys: ["fountain_flush_intensity"],
    idSuffixes: ["_flush_intensity", "_fountain_flush_intensity"],
  },
  flushInterval: {
    domain: "number",
    translationKeys: ["fountain_flush_interval"],
    idSuffixes: ["_auto_flush_interval", "_fountain_flush_interval"],
  },
  waterChangeCycle: {
    domain: "number",
    translationKeys: ["fountain_water_change_cycle"],
    idSuffixes: ["_water_change_cycle", "_fountain_water_change_cycle"],
  },
  cleanTankLight: {
    domain: "light",
    translationKeys: ["fountain_clean_tank_light"],
    idSuffixes: ["_clean_tank_red_light", "_fountain_clean_tank_light"],
  },
  wasteTankLight: {
    domain: "light",
    translationKeys: ["fountain_waste_tank_light"],
    idSuffixes: ["_waste_tank_red_light", "_fountain_waste_tank_light"],
  },
  deepCleanStart: {
    domain: "button",
    translationKeys: ["fountain_deep_clean_start"],
    idSuffixes: ["_start_boiling_water_deep_clean", "_fountain_deep_clean_start"],
  },
  deepCleanConfirm: {
    domain: "button",
    translationKeys: ["fountain_deep_clean_confirm"],
    idSuffixes: ["_confirm_boiling_water_added", "_fountain_deep_clean_confirm"],
  },
  deepCleanStop: {
    domain: "button",
    translationKeys: ["fountain_deep_clean_stop"],
    idSuffixes: ["_stop_deep_clean", "_fountain_deep_clean_stop"],
  },
  doNotDisturb: {
    domain: "switch",
    translationKeys: ["fountain_do_not_disturb"],
    idSuffixes: ["_quiet_hours", "_do_not_disturb", "_fountain_do_not_disturb"],
  },
  drinkDetection: {
    domain: "switch",
    translationKeys: ["fountain_drink_detection"],
    idSuffixes: ["_drinking_detection", "_fountain_drink_detection"],
  },
  statusLeds: {
    domain: "switch",
    translationKeys: ["light_mode"],
    idSuffixes: ["_status_led_schedule", "_light_mode"],
  },
  beeps: {
    domain: "switch",
    translationKeys: ["fountain_beeps"],
    idSuffixes: ["_beeps", "_fountain_beeps"],
  },
  autoWaterChange: {
    domain: "switch",
    translationKeys: ["fountain_auto_water_change"],
    idSuffixes: ["_auto_water_change", "_fountain_auto_water_change"],
  },
  quietFrom: {
    domain: "time",
    translationKeys: ["fountain_quiet_from"],
    idSuffixes: ["_quiet_hours_from", "_fountain_quiet_from"],
  },
  quietUntil: {
    domain: "time",
    translationKeys: ["fountain_quiet_until"],
    idSuffixes: ["_quiet_hours_until", "_fountain_quiet_until"],
  },
  flowOnMinutes: {
    domain: "number",
    translationKeys: ["fountain_flow_on_minutes"],
    idSuffixes: ["_flow_on_time", "_fountain_flow_on_minutes"],
  },
  flowOffMinutes: {
    domain: "number",
    translationKeys: ["fountain_flow_off_minutes"],
    idSuffixes: ["_flow_pause_time", "_fountain_flow_off_minutes"],
  },
  nextFlush: {
    domain: "sensor",
    translationKeys: ["fountain_next_flush"],
    idSuffixes: ["_next_flush", "_fountain_next_flush"],
  },
  lastRefill: {
    domain: "sensor",
    translationKeys: ["fountain_last_refill"],
    idSuffixes: ["_last_tray_refill", "_fountain_last_refill"],
  },
  problem: {
    domain: "binary_sensor",
    translationKeys: ["fountain_problem"],
    idSuffixes: ["_problem", "_fountain_problem"],
  },
  clearAlertsButton: {
    domain: "button",
    translationKeys: ["fountain_clear_alerts"],
    idSuffixes: ["_clear_alerts", "_fountain_clear_alerts"],
  },
  firmware: {
    domain: "sensor",
    translationKeys: ["firmware"],
    idSuffixes: ["_firmware"],
  },
  microphone: {
    domain: "switch",
    translationKeys: ["microphone"],
    idSuffixes: ["_microphone"],
  },
  cloudSwitch: {
    domain: "switch",
    translationKeys: ["cloud", "petkit_cloud"],
    idSuffixes: ["_cloud", "_petkit_cloud"],
  },
  nightVision: {
    domain: "switch",
    translationKeys: ["night", "night_vision"],
    idSuffixes: ["_night", "_night_vision"],
  },
  timeDisplay: {
    domain: "switch",
    translationKeys: ["time_display"],
    idSuffixes: ["_video_timestamp_overlay", "_time_display"],
  },
  socTemp: {
    domain: "sensor",
    translationKeys: ["fountain_soc_temperature"],
    idSuffixes: ["_soc_temperature", "_fountain_soc_temperature"],
  },
  dcVoltage: {
    domain: "sensor",
    translationKeys: ["fountain_dc_voltage"],
    idSuffixes: ["_supply_voltage", "_fountain_dc_voltage"],
  },
  lastSeenPet: {
    domain: "sensor",
    translationKeys: ["last_seen_pet"],
    idSuffixes: ["_last_seen_pet"],
  },
};

/** Resolve every fountain entity role for one Kibble W7H device from `hass.entities`. */
export function resolveFountainEntities(
  entities: Record<string, EntityRegistryEntry>,
  deviceId: string,
): FountainEntities {
  const result: FountainEntities = { deviceId };
  const forDevice = Object.values(entities).filter(
    (e) => e.device_id === deviceId && !e.disabled_by,
  );

  for (const entry of forDevice) {
    if (domainOf(entry.entity_id) === "camera" && !result.camera) {
      result.camera = entry.entity_id;
      continue;
    }
    for (const [role, rule] of Object.entries(FOUNTAIN_RULES) as Array<[FountainRuleRole, RoleRule]>) {
      if (result[role]) continue;
      if (matchesRule(entry, rule)) {
        result[role] = entry.entity_id;
        break;
      }
    }
  }

  return result;
}
