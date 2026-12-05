import { describe, expect, test } from "bun:test";
import { photoScene } from "../src/lib/photo-queue";
import type { Asset, PhotoQueueItem, Sample } from "../src/types";

const asset = (id: string): Asset => ({ id, url: `/media/${id}` }) as Asset;

function photo(visit: Partial<PhotoQueueItem["visit"]>, own: Asset | null | undefined = undefined): PhotoQueueItem {
  const sample = { uid: "s", t: 1, body: null, face: null, guess: null, guess_confidence: null, review: null, label: null, sid: null, box: null, crop: null, peers: [], cat: null, scene: own } as Sample;
  return { sample, visit: { uid: "v", start: 1, kind: "visit", scene: null, in_scene: false, ...visit } };
}

describe("photoScene", () => {
  test("a photo with its own frame shows that frame, marked exact", () => {
    const own = asset("own");
    expect(photoScene(photo({ scene: asset("visit"), scene_exact: true, in_scene: true }, own))).toEqual({ asset: own, exact: true });
  });

  test("a photo without a frame of its own falls back to the visit's scene and says it is not exact", () => {
    const visit = asset("visit");
    expect(photoScene(photo({ scene: visit, scene_exact: false }, null))).toEqual({ asset: visit, exact: false });
  });

  test("an older Kibble that sends no scene_exact is exact only when the box points into the scene", () => {
    const visit = asset("visit");
    expect(photoScene(photo({ scene: visit, in_scene: true }))).toEqual({ asset: visit, exact: true });
    expect(photoScene(photo({ scene: visit, in_scene: false }))).toEqual({ asset: visit, exact: false });
  });

  test("no picture at all offers nothing", () => {
    expect(photoScene(photo({ scene: null, scene_exact: false })).asset).toBeNull();
  });
});
