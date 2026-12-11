import { describe, expect, it } from "bun:test";
import { resolveFountainEntities } from "../src/lib/resolve-entities";
import type { EntityRegistryEntry } from "../src/types";

function entry(
  entity_id: string,
  translation_key: string,
  opts: Partial<EntityRegistryEntry> = {},
): [string, EntityRegistryEntry] {
  return [
    entity_id,
    {
      entity_id,
      device_id: "dev_founty",
      translation_key,
      disabled_by: null,
      ...opts,
    },
  ];
}

describe("resolveFountainEntities", () => {
  it("resolves all Founty entities by translation_key regardless of user rename", () => {
    const registry: Record<string, EntityRegistryEntry> = Object.fromEntries([
      entry("camera.founty", ""),
      entry("sensor.founty_clean_tank", "fountain_clean_level"),
      entry("sensor.founty_waste_tank", "fountain_waste_level"),
      entry("sensor.founty_water_temperature", "fountain_water_temperature"),
      entry("sensor.founty_activity", "fountain_activity"),
      entry("sensor.founty_fountain_cube_c_remaining", "fountain_cube_days"),
      entry("binary_sensor.founty_drinking", "fountain_drinking"),
      entry("binary_sensor.founty_drinking_tray", "fountain_tray_installed"),
      entry("binary_sensor.founty_clean_tank_seated", "fountain_clean_tank_installed"),
      entry("binary_sensor.founty_waste_tank_seated", "fountain_waste_tank_installed"),
      entry("select.founty_water_flow", "fountain_flow_mode"),
      entry("button.founty_flush_tray", "fountain_flush"),
      entry("button.founty_manual_tray_drain", "fountain_drain"),
      entry("button.founty_refill_tray", "fountain_refill"),
      entry("switch.founty_child_lock", "fountain_child_lock"),
      // Disabled optional heater entities should be skipped until user enables them
      entry("switch.founty_water_heater", "fountain_heater", { disabled_by: "integration" }),
      entry("binary_sensor.founty_heating", "fountain_heating", { disabled_by: "integration" }),
      // Unrelated device should be ignored
      entry("sensor.other_clean_tank", "fountain_clean_level", { device_id: "dev_other" }),
    ]);

    const res = resolveFountainEntities(registry, "dev_founty");
    expect(res.camera).toBe("camera.founty");
    expect(res.cleanLevel).toBe("sensor.founty_clean_tank");
    expect(res.wasteLevel).toBe("sensor.founty_waste_tank");
    expect(res.waterTemp).toBe("sensor.founty_water_temperature");
    expect(res.activity).toBe("sensor.founty_activity");
    expect(res.cubeDays).toBe("sensor.founty_fountain_cube_c_remaining");
    expect(res.drinking).toBe("binary_sensor.founty_drinking");
    expect(res.trayInstalled).toBe("binary_sensor.founty_drinking_tray");
    expect(res.cleanInstalled).toBe("binary_sensor.founty_clean_tank_seated");
    expect(res.wasteInstalled).toBe("binary_sensor.founty_waste_tank_seated");
    expect(res.flowMode).toBe("select.founty_water_flow");
    expect(res.flushButton).toBe("button.founty_flush_tray");
    expect(res.drainButton).toBe("button.founty_manual_tray_drain");
    expect(res.refillButton).toBe("button.founty_refill_tray");
    expect(res.childLock).toBe("switch.founty_child_lock");
    expect(res.heaterSwitch).toBeUndefined();
    expect(res.heatingBinary).toBeUndefined();
  });

  it("picks up optional heater switch once enabled in HA registry", () => {
    const registry: Record<string, EntityRegistryEntry> = Object.fromEntries([
      entry("switch.my_renamed_fountain_heater", "fountain_heater"),
      entry("number.my_renamed_fountain_target", "fountain_target_temp"),
    ]);
    const res = resolveFountainEntities(registry, "dev_founty");
    expect(res.heaterSwitch).toBe("switch.my_renamed_fountain_heater");
    expect(res.targetTemp).toBe("number.my_renamed_fountain_target");
  });

  it("resolves red tank lights and boiling water deep clean controls by translation_key and suffix", () => {
    const byKey: Record<string, EntityRegistryEntry> = Object.fromEntries([
      entry("light.custom_clean_red", "fountain_clean_tank_light"),
      entry("light.custom_waste_red", "fountain_waste_tank_light"),
      entry("button.custom_dc_start", "fountain_deep_clean_start"),
      entry("button.custom_dc_confirm", "fountain_deep_clean_confirm"),
      entry("button.custom_dc_stop", "fountain_deep_clean_stop"),
      entry("switch.founty_white_fill_light", "fountain_light_assist"),
    ]);
    const resByKey = resolveFountainEntities(byKey, "dev_founty");
    expect(resByKey.cleanTankLight).toBe("light.custom_clean_red");
    expect(resByKey.wasteTankLight).toBe("light.custom_waste_red");
    expect(resByKey.deepCleanStart).toBe("button.custom_dc_start");
    expect(resByKey.deepCleanConfirm).toBe("button.custom_dc_confirm");
    expect(resByKey.deepCleanStop).toBe("button.custom_dc_stop");
    expect("lightAssist" in resByKey).toBe(false);

    const bySuffix: Record<string, EntityRegistryEntry> = Object.fromEntries([
      entry("light.founty_clean_tank_red_light", ""),
      entry("light.founty_waste_tank_red_light", ""),
      entry("button.founty_start_boiling_water_deep_clean", ""),
      entry("button.founty_confirm_boiling_water_added", ""),
      entry("button.founty_stop_deep_clean", ""),
    ]);
    const resBySuffix = resolveFountainEntities(bySuffix, "dev_founty");
    expect(resBySuffix.cleanTankLight).toBe("light.founty_clean_tank_red_light");
    expect(resBySuffix.wasteTankLight).toBe("light.founty_waste_tank_red_light");
    expect(resBySuffix.deepCleanStart).toBe("button.founty_start_boiling_water_deep_clean");
    expect(resBySuffix.deepCleanConfirm).toBe("button.founty_confirm_boiling_water_added");
    expect(resBySuffix.deepCleanStop).toBe("button.founty_stop_deep_clean");
  });

  it("finds the water-level calibration buttons by translation key, even when renamed", () => {
    const registry: Record<string, EntityRegistryEntry> = Object.fromEntries([
      entry("button.renamed_a", "fountain_reset_water_calibration"),
      entry("button.renamed_b", "fountain_clean_tank_refilled"),
    ]);
    const res = resolveFountainEntities(registry, "dev_founty");
    expect(res.resetWaterCalibrationButton).toBe("button.renamed_a");
    expect(res.cleanTankRefilledButton).toBe("button.renamed_b");
  });

  it("resolves the automatic-care entities by translation_key and by id suffix", () => {
    const byKey: Record<string, EntityRegistryEntry> = Object.fromEntries([
      entry("switch.a", "fountain_auto_water_change"),
      entry("switch.b", "fountain_beeps"),
      entry("switch.c", "fountain_do_not_disturb"),
      entry("time.d", "fountain_quiet_from"),
      entry("time.d2", "fountain_quiet_until"),
      entry("number.e", "fountain_flow_on_minutes"),
      entry("number.f", "fountain_flow_off_minutes"),
      entry("sensor.g", "fountain_next_flush"),
      entry("sensor.h", "fountain_last_refill"),
      entry("binary_sensor.i", "fountain_problem"),
      entry("button.j", "fountain_clear_alerts"),
    ]);
    const res = resolveFountainEntities(byKey, "dev_founty");
    expect(res.autoWaterChange).toBe("switch.a");
    expect(res.beeps).toBe("switch.b");
    expect(res.doNotDisturb).toBe("switch.c");
    expect(res.quietFrom).toBe("time.d");
    expect(res.quietUntil).toBe("time.d2");
    expect(res.flowOnMinutes).toBe("number.e");
    expect(res.flowOffMinutes).toBe("number.f");
    expect(res.nextFlush).toBe("sensor.g");
    expect(res.lastRefill).toBe("sensor.h");
    expect(res.problem).toBe("binary_sensor.i");
    expect(res.clearAlertsButton).toBe("button.j");

    const bySuffix: Record<string, EntityRegistryEntry> = Object.fromEntries([
      entry("switch.plant_room_founty_quiet_hours", ""),
      entry("switch.plant_room_founty_beeps", ""),
      entry("time.plant_room_founty_quiet_hours_from", ""),
      entry("time.plant_room_founty_quiet_hours_until", ""),
      entry("sensor.plant_room_founty_last_tray_refill", ""),
    ]);
    const res2 = resolveFountainEntities(bySuffix, "dev_founty");
    expect(res2.doNotDisturb).toBe("switch.plant_room_founty_quiet_hours");
    expect(res2.beeps).toBe("switch.plant_room_founty_beeps");
    expect(res2.quietFrom).toBe("time.plant_room_founty_quiet_hours_from");
    expect(res2.quietUntil).toBe("time.plant_room_founty_quiet_hours_until");
    expect(res2.lastRefill).toBe("sensor.plant_room_founty_last_tray_refill");
  });
});
