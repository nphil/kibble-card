import { describe, it, expect } from "bun:test";
import { popupForHash, settingsPopupHash } from "../src/lib/popup-hash";
import type { KibbleCardConfig } from "../src/types";

describe("popupForHash", () => {
  describe("detection areas popup", () => {
    it("opens detection areas with default hash", () => {
      const config: KibbleCardConfig = { type: "custom:kibble-card", device_id: "test" };
      expect(popupForHash("#detection-areas", config)).toBe("detection-areas");
    });

    it("opens detection areas with custom hash", () => {
      const config: KibbleCardConfig = {
        type: "custom:kibble-card",
        device_id: "test",
        detection_areas_hash: "#camera-setup",
      };
      expect(popupForHash("#camera-setup", config)).toBe("detection-areas");
    });

    it("respects custom detection areas hash over default", () => {
      const config: KibbleCardConfig = {
        type: "custom:kibble-card",
        device_id: "test",
        detection_areas_hash: "#exclude-areas",
      };
      expect(popupForHash("#detection-areas", config)).toBeNull();
      expect(popupForHash("#exclude-areas", config)).toBe("detection-areas");
    });
  });

  describe("no popup", () => {
    it("returns null for unmatched hash", () => {
      const config: KibbleCardConfig = { type: "custom:kibble-card", device_id: "test" };
      expect(popupForHash("#unknown", config)).toBeNull();
    });

    it("returns null for settings hash (no in-card handler)", () => {
      const config: KibbleCardConfig = {
        type: "custom:kibble-card",
        device_id: "test",
        settings_hash: "#settings-popup",
      };
      expect(popupForHash("#settings-popup", config)).toBeNull();
    });

    it("returns null for empty hash", () => {
      const config: KibbleCardConfig = { type: "custom:kibble-card", device_id: "test" };
      expect(popupForHash("", config)).toBeNull();
    });

    it("returns null for bare hash without leading #", () => {
      const config: KibbleCardConfig = { type: "custom:kibble-card", device_id: "test" };
      expect(popupForHash("detection-areas", config)).toBeNull();
    });
  });

  describe("config undefined", () => {
    it("returns null when config is undefined", () => {
      expect(popupForHash("#detection-areas", undefined)).toBeNull();
    });
  });
});

describe("fountain card hash routing", () => {
  it("settings_hash set: every tap target navigates to it, #-prefixed", () => {
    expect(settingsPopupHash({ settings_hash: "#fountain-settings" })).toBe("#fountain-settings");
    expect(settingsPopupHash({ settings_hash: "fountain-settings" })).toBe("#fountain-settings");
  });

  it("settings_hash unset or empty: null, so the built-in drawer opens", () => {
    expect(settingsPopupHash({})).toBeNull();
    expect(settingsPopupHash({ settings_hash: "" })).toBeNull();
    expect(settingsPopupHash(undefined)).toBeNull();
  });

  it("detection areas open on the default and on a custom hash", () => {
    expect(popupForHash("#detection-areas", {})).toBe("detection-areas");
    expect(popupForHash("#fountain-settings", { settings_hash: "#fountain-settings" })).toBeNull();
    expect(popupForHash("#areas", { detection_areas_hash: "#areas" })).toBe("detection-areas");
    expect(popupForHash("#detection-areas", { detection_areas_hash: "#areas" })).toBeNull();
  });
});
