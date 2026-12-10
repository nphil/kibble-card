/** Pure state projection for the Petkit Eversweet Ultra AI (W7H) water fountain card.
 *
 * Keeps every hardware honesty rule testable without DOM or Home Assistant:
 *  - Clean tank (5.0 L) and Waste tank (1.8 L) are physically separate (OneWay system).
 *  - Missing/unavailable sensors stay "unknown" (never guessed as full or empty).
 *  - Tank/tray unseated faults and waste-full/clean-empty conditions produce one calm,
 *    plain-language attention sentence explaining what to do.
 *  - Flush/refill is gated on tanks & tray being installed and waste tank not full.
 */

export type TankTone = "ok" | "warn" | "alert" | "unknown";
export type CleanTankLevel = "full" | "ok" | "low" | "empty" | "unknown";
export type WasteTankLevel = "empty" | "ok" | "high" | "full" | "unknown";
export type FountainFlowMode = "off" | "smart" | "continuous" | "unknown";
export type FountainActivity = "idle" | "circulating" | "refilling" | "draining" | "flushing" | "drinking" | "offline";
export type DeepCleanStage = "idle" | "draining" | "add_water" | "circulating" | "cooling";

export interface FountainSnapshot {
  online: boolean;
  cleanLevel: CleanTankLevel;
  cleanPercent: number | null;
  wasteLevel: WasteTankLevel;
  wastePercent: number | null;
  trayInstalled: boolean | null;
  cleanTankInstalled: boolean | null;
  wasteTankInstalled: boolean | null;
  flowMode: FountainFlowMode;
  activity: FountainActivity;
  waterTempC: number | null;
  heaterInstalled: boolean;
  heaterEnabled: boolean;
  heatingNow: boolean;
  childLock: boolean;
  cubeDaysLeft: number | null;
  drinkingNowCat: string | null;
  lastDrinkSummary: string | null;
  deepCleanStage?: DeepCleanStage;
  deepCleanRemainingS?: number | null;
  /** Learned water ledger (integration sensor attributes); absent on older firmware. */
  cleanLiters?: number | null;
  wasteLiters?: number | null;
  wasteCapacityLiters?: number | null;
  /** True when the estimate started from a detected refill/emptying; null = not reported. */
  cleanTracking?: boolean | null;
  wasteTracking?: boolean | null;
  waterCalibration?: WaterCalibration | null;
}

export type WaterCalibrationStatus = "default" | "learning" | "calibrated";

export interface WaterCalibration {
  status: WaterCalibrationStatus;
  cleanCycles: number | null;
  wasteCycles: number | null;
  trayRefills: number | null;
  flowMlPerS: number | null;
}

export interface TankPresentation {
  label: string;
  stateWord: string;
  detail: string;
  tone: TankTone;
  /** 0..1 visual fill fraction for the SVG tank cutaway. */
  fillFraction: number;
  installed: boolean | null;
}

export interface FountainAttention {
  tone: "warn" | "alert";
  message: string;
}

export function parseCleanLevel(raw: string | undefined): CleanTankLevel {
  const s = (raw ?? "").trim().toLowerCase();
  if (s === "full") return "full";
  if (s === "ok" || s === "normal" || s === "good" || s === "high") return "ok";
  if (s === "low") return "low";
  if (s === "empty" || s === "out") return "empty";
  return "unknown";
}

export function parseWasteLevel(raw: string | undefined): WasteTankLevel {
  const s = (raw ?? "").trim().toLowerCase();
  if (s === "empty" || s === "clear") return "empty";
  if (s === "ok" || s === "normal" || s === "low") return "ok";
  if (s === "high" || s === "almost_full") return "high";
  if (s === "full") return "full";
  return "unknown";
}

export function parseFlowMode(raw: string | undefined): FountainFlowMode {
  const s = (raw ?? "").trim().toLowerCase();
  if (s === "off" || s === "paused") return "off";
  if (s === "smart" || s === "intermittent" || s === "auto" || s === "motion") return "smart";
  if (s === "continuous" || s === "normal" || s === "on") return "continuous";
  return "unknown";
}

export function parseDeepCleanStage(raw: unknown): DeepCleanStage {
  const s = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (s === "draining" || s === "add_water" || s === "circulating" || s === "cooling") return s;
  return "idle";
}

export function isDeepCleanHot(stage: DeepCleanStage | undefined): boolean {
  return stage === "circulating" || stage === "cooling";
}

export function deepCleanStageLabel(stage: DeepCleanStage): string {
  switch (stage) {
    case "draining":
      return "Draining tray";
    case "add_water":
      return "Ready for boiling water";
    case "circulating":
      return "Circulating hot water";
    case "cooling":
      return "Cooling down";
    default:
      return "Idle";
  }
}

export function formatDeepCleanRemaining(seconds: number | null | undefined): string | null {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) return null;
  const total = Math.ceil(seconds);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  if (mins === 0) return `${rem} sec left`;
  return rem === 0 ? `${mins} min left` : `${mins} min ${rem} sec left`;
}

function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

export function presentCleanTank(
  level: CleanTankLevel,
  percent: number | null,
  installed: boolean | null,
): TankPresentation {
  if (installed === false) {
    return {
      label: "Clean tank",
      stateWord: "Removed",
      detail: "Seat the 5 L fresh-water tank back onto the base.",
      tone: "alert",
      fillFraction: 0,
      installed: false,
    };
  }
  const pct = percent !== null && Number.isFinite(percent) ? Math.round(clamp01(percent / 100) * 100) : null;
  switch (level) {
    case "full":
      return {
        label: "Clean tank",
        stateWord: pct !== null ? `${pct}%` : "Full",
        detail: "5 L fresh-water reservoir is topped up.",
        tone: "ok",
        fillFraction: pct !== null ? clamp01(pct / 100) : 0.92,
        installed,
      };
    case "ok":
      return {
        label: "Clean tank",
        stateWord: pct !== null ? `${pct}%` : "Good",
        detail: "Fresh water ready for OneWay refills.",
        tone: "ok",
        fillFraction: pct !== null ? clamp01(pct / 100) : 0.68,
        installed,
      };
    case "low":
      return {
        label: "Clean tank",
        stateWord: pct !== null ? `${pct}%` : "Low",
        detail: "Top up the 5 L clean tank soon.",
        tone: "warn",
        fillFraction: pct !== null ? Math.max(0.14, clamp01(pct / 100)) : 0.22,
        installed,
      };
    case "empty":
      return {
        label: "Clean tank",
        stateWord: "Empty",
        detail: "Refill the clean tank so the fountain can refresh the tray.",
        tone: "alert",
        fillFraction: 0.04,
        installed,
      };
    default:
      return {
        label: "Clean tank",
        stateWord: pct !== null ? `${pct}%` : "—",
        detail: "Waiting for clean-tank sensor reading.",
        tone: pct !== null ? (pct <= 15 ? "warn" : "ok") : "unknown",
        fillFraction: pct !== null ? clamp01(pct / 100) : 0,
        installed,
      };
  }
}

export function presentWasteTank(
  level: WasteTankLevel,
  percent: number | null,
  installed: boolean | null,
): TankPresentation {
  if (installed === false) {
    return {
      label: "Waste tank",
      stateWord: "Removed",
      detail: "Slide the 1.8 L waste tank back in before flushing.",
      tone: "alert",
      fillFraction: 0,
      installed: false,
    };
  }
  const pct = percent !== null && Number.isFinite(percent) ? Math.round(clamp01(percent / 100) * 100) : null;
  switch (level) {
    case "empty":
      return {
        label: "Waste tank",
        stateWord: pct !== null ? `${pct}%` : "Empty",
        detail: "1.8 L waste tank has full room for upcoming flushes.",
        tone: "ok",
        fillFraction: pct !== null ? clamp01(pct / 100) : 0.06,
        installed,
      };
    case "ok":
      return {
        label: "Waste tank",
        stateWord: pct !== null ? `${pct}%` : "Room left",
        detail: "Used tray water is isolated from fresh water.",
        tone: "ok",
        fillFraction: pct !== null ? clamp01(pct / 100) : 0.34,
        installed,
      };
    case "high":
      return {
        label: "Waste tank",
        stateWord: pct !== null ? `${pct}%` : "Nearly full",
        detail: "Empty the 1.8 L waste tank soon to keep auto-flush active.",
        tone: "warn",
        fillFraction: pct !== null ? Math.max(0.72, clamp01(pct / 100)) : 0.78,
        installed,
      };
    case "full":
      return {
        label: "Waste tank",
        stateWord: "Full",
        detail: "Empty the waste tank to resume tray flushes.",
        tone: "alert",
        fillFraction: 0.96,
        installed,
      };
    default:
      return {
        label: "Waste tank",
        stateWord: pct !== null ? `${pct}%` : "—",
        detail: "Waiting for waste-tank sensor reading.",
        tone: pct !== null ? (pct >= 80 ? "warn" : "ok") : "unknown",
        fillFraction: pct !== null ? clamp01(pct / 100) : 0,
        installed,
      };
  }
}

export function fountainAttention(snap: FountainSnapshot): FountainAttention | null {
  if (!snap.online) {
    return { tone: "alert", message: "Fountain is offline. Check power or Wi-Fi." };
  }
  if (snap.trayInstalled === false) {
    return { tone: "alert", message: "Stainless drinking tray is lifted. Seat it to resume water flow." };
  }
  if (snap.cleanTankInstalled === false) {
    return { tone: "alert", message: "Clean water tank is removed. Place it back on the base." };
  }
  if (snap.wasteTankInstalled === false) {
    return { tone: "alert", message: "Waste tank is removed. Reinsert it before flushing." };
  }
  if (snap.cleanLevel === "empty") {
    return { tone: "alert", message: "Clean tank is empty. Refill the 5 L tank with fresh water." };
  }
  if (snap.wasteLevel === "full") {
    return { tone: "alert", message: "Waste tank is full. Empty it to resume automatic flushes." };
  }
  if (snap.cleanLevel === "low" && snap.wasteLevel === "high") {
    return { tone: "warn", message: "Clean tank is low and waste tank is nearly full." };
  }
  if (snap.cleanLevel === "low") {
    return { tone: "warn", message: "Clean tank is getting low. Top up soon." };
  }
  if (snap.wasteLevel === "high") {
    return { tone: "warn", message: "Waste tank is nearly full. Empty soon." };
  }
  return null;
}

export function canTriggerFlush(snap: FountainSnapshot): { allowed: boolean; reason?: string } {
  if (!snap.online) return { allowed: false, reason: "Fountain is offline" };
  if (isDeepCleanHot(snap.deepCleanStage)) return { allowed: false, reason: "Locked while water is hot" };
  if (snap.deepCleanStage && snap.deepCleanStage !== "idle") {
    return { allowed: false, reason: "Deep clean in progress" };
  }
  if (snap.trayInstalled === false) return { allowed: false, reason: "Seat the tray first" };
  if (snap.cleanTankInstalled === false) return { allowed: false, reason: "Seat the clean tank first" };
  if (snap.wasteTankInstalled === false) return { allowed: false, reason: "Seat the waste tank first" };
  if (snap.cleanLevel === "empty") return { allowed: false, reason: "Refill clean tank first" };
  if (snap.wasteLevel === "full") return { allowed: false, reason: "Empty waste tank first" };
  if (snap.activity === "flushing" || snap.activity === "draining" || snap.activity === "refilling") {
    return { allowed: false, reason: "Cycle already running" };
  }
  return { allowed: true };
}

export const CLEAN_TANK_LITERS = 5.0;
export const WASTE_TANK_LITERS = 1.8;

export function formatTankVolume(fillFraction: number, capacityLiters: number, installed: boolean | null, tone: TankTone): string {
  if (installed === false || tone === "unknown") return `— / ${capacityLiters.toFixed(1)} L`;
  const est = Math.max(0, Math.min(capacityLiters, fillFraction * capacityLiters));
  return `~${est.toFixed(1)} / ${capacityLiters.toFixed(1)} L`;
}

export interface TankEstimate {
  /** e.g. "~3.2 L left" (clean) or "~1.1 of 1.8 L" (waste). */
  text: string;
  /** Plain-language caveat, only when the fountain says it lost track of the level. */
  hint: string | null;
}

/**
 * Learned tank estimate for the settings list. Falls back to the level-bucket volume when the
 * fountain reports no millilitre estimate (older firmware). `tracking === false` means the
 * estimate did not start from a detected refill/emptying, so it gets an "estimate" hint.
 */
export function formatTankEstimate(
  tank: "clean" | "waste",
  liters: number | null | undefined,
  capacityLiters: number,
  tracking: boolean | null | undefined,
): TankEstimate | null {
  if (typeof liters !== "number" || !Number.isFinite(liters)) return null;
  const est = Math.max(0, Math.min(capacityLiters, liters));
  const text =
    tank === "clean" ? `~${est.toFixed(1)} L left` : `~${est.toFixed(1)} of ${capacityLiters.toFixed(1)} L`;
  const hint =
    tracking === false
      ? tank === "clean"
        ? "Rough estimate until the next refill"
        : "Rough estimate until the waste tank is next emptied"
      : null;
  return { text, hint };
}

/** Refills/cycles the fountain wants to see before it calls its water readings calibrated. */
export const CALIBRATION_REFILLS_TARGET = 3;

export function parseWaterCalibration(attrs: Record<string, unknown> | undefined): WaterCalibration | null {
  if (!attrs) return null;
  const raw = typeof attrs.calibration_status === "string" ? attrs.calibration_status.trim().toLowerCase() : "";
  if (raw !== "default" && raw !== "learning" && raw !== "calibrated") return null;
  const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
  return {
    status: raw,
    cleanCycles: num(attrs.clean_cycles),
    wasteCycles: num(attrs.waste_cycles),
    trayRefills: num(attrs.tray_refills),
    flowMlPerS: num(attrs.flow_ml_per_s),
  };
}

/** One plain sentence about how well the fountain knows its own water levels. */
export function describeWaterCalibration(cal: WaterCalibration): string {
  switch (cal.status) {
    case "calibrated":
      return "Calibrated";
    case "learning": {
      const done = cal.cleanCycles ?? 0;
      return done >= CALIBRATION_REFILLS_TARGET
        ? `Learning, ${done} refills measured`
        : `Learning, ${done} of ${CALIBRATION_REFILLS_TARGET} refills measured`;
    }
    default:
      return "Using defaults until it has measured a few refills";
  }
}

/** Small detail lines under the calibration status (learned waste size and pump speed). */
export function waterCalibrationDetails(
  cal: WaterCalibration,
  wasteCapacityLiters: number | null | undefined,
): string[] {
  const lines: string[] = [];
  if (typeof wasteCapacityLiters === "number" && Number.isFinite(wasteCapacityLiters)) {
    lines.push(`Waste tank holds about ${wasteCapacityLiters.toFixed(1)} L`);
  }
  if (cal.flowMlPerS !== null && cal.flowMlPerS > 0) {
    lines.push(`Refill pump moves about ${Math.round(cal.flowMlPerS)} mL a second`);
  }
  return lines;
}

export function formatWaterTemp(tempC: number | null, unit: "F" | "C" = "F"): string {
  if (tempC === null || !Number.isFinite(tempC)) return "—";
  if (unit === "C") return `${tempC.toFixed(1)} °C`;
  const f = (tempC * 9) / 5 + 32;
  return `${Math.round(f)} °F`;
}

export function fountainHeadline(snap: FountainSnapshot): string {
  if (!snap.online) return "Fountain offline";
  if (snap.deepCleanStage && snap.deepCleanStage !== "idle") {
    return `Deep clean: ${deepCleanStageLabel(snap.deepCleanStage).toLowerCase()}`;
  }
  if (snap.drinkingNowCat) return `${snap.drinkingNowCat} is drinking now`;
  switch (snap.activity) {
    case "flushing":
      return "Flushing tray and refilling fresh water";
    case "draining":
      return "Draining used water to waste tank";
    case "refilling":
      return "Refilling tray from clean tank";
    case "circulating":
      return "SpringFlow circulating fresh water";
    default:
      break;
  }
  if (snap.lastDrinkSummary) return snap.lastDrinkSummary;
  if (snap.flowMode === "continuous") return "Continuous flow active";
  if (snap.flowMode === "smart") return "Smart flow ready";
  if (snap.flowMode === "off") return "Water flow paused";
  return "Fresh water ready";
}
