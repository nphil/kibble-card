/** Kibble Fountain Activity Card (`custom:kibble-fountain-timeline-card`).
 *
 * Thin specialization of `KibbleTimelineCard` defaulting `mode: "fountain"`, so both feeders
 * and fountains share the exact same responsive rail, per-cat summary strip, filter pills,
 * `"Check photos"` review queue, `"Who was here?"` tagging flow, and `<kibble-label-sheet>`
 * model-training workflow.
 */

import { KibbleTimelineCard } from "./kibble-timeline-card";
import type { KibbleTimelineCardConfig } from "./types";

export class KibbleFountainTimelineCard extends KibbleTimelineCard {
  override setConfig(config: KibbleTimelineCardConfig): void {
    super.setConfig({
      ...config,
      mode: config.mode ?? "fountain",
      name: config.name ?? "Founty activity",
    });
  }
}

if (!customElements.get("kibble-fountain-timeline-card")) {
  customElements.define("kibble-fountain-timeline-card", KibbleFountainTimelineCard);
}

const customCards = ((window as unknown as { customCards?: Array<Record<string, unknown>> }).customCards ??= []);
if (!customCards.some((c) => c.type === "kibble-fountain-timeline-card")) {
  customCards.push({
    type: "kibble-fountain-timeline-card",
    name: "Kibble Fountain Activity",
    description: "Drinking log, per-cat hydration summary, cat tagging for model training, and tray cycles for Founty",
    preview: true,
  });
}
