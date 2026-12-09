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
});
