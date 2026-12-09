import { describe, expect, test } from "bun:test";
import {
  TALKBACK_AUDIO_CONSTRAINTS,
  applyLowLatencyReceiverHint,
  requestTalkbackMicrophone,
} from "../src/lib/scrypted-live";

describe("applyLowLatencyReceiverHint", () => {
  test("sets playoutDelayHint and jitterBufferTarget to 0 when present", () => {
    const fakeReceiver = { playoutDelayHint: 0.25, jitterBufferTarget: 150 } as unknown as RTCRtpReceiver;
    applyLowLatencyReceiverHint(fakeReceiver);
    expect((fakeReceiver as unknown as { playoutDelayHint: number }).playoutDelayHint).toBe(0);
    expect((fakeReceiver as unknown as { jitterBufferTarget: number }).jitterBufferTarget).toBe(0);
  });

  test("is a safe no-op for null or receivers without hint properties", () => {
    expect(() => applyLowLatencyReceiverHint(null)).not.toThrow();
    expect(() => applyLowLatencyReceiverHint(undefined)).not.toThrow();
    const bare = {} as RTCRtpReceiver;
    expect(() => applyLowLatencyReceiverHint(bare)).not.toThrow();
    expect("playoutDelayHint" in bare).toBe(false);
  });
});

describe("requestTalkbackMicrophone", () => {
  test("requests 48 kHz mono voice constraints with AEC/NS/AGC", async () => {
    const calls: MediaStreamConstraints[] = [];
    const fakeStream = {} as MediaStream;
    const stream = await requestTalkbackMicrophone({
      getUserMedia: async (c) => {
        calls.push(c ?? {});
        return fakeStream;
      },
    });
    expect(stream).toBe(fakeStream);
    expect(calls).toEqual([{ audio: TALKBACK_AUDIO_CONSTRAINTS, video: false }]);
    expect(TALKBACK_AUDIO_CONSTRAINTS.sampleRate).toBe(48000);
    expect(TALKBACK_AUDIO_CONSTRAINTS.echoCancellation).toBe(true);
    expect(TALKBACK_AUDIO_CONSTRAINTS.noiseSuppression).toBe(true);
  });

  test("falls back to plain audio:true when advanced constraints are rejected", async () => {
    const calls: MediaStreamConstraints[] = [];
    const fakeStream = {} as MediaStream;
    const stream = await requestTalkbackMicrophone({
      getUserMedia: async (c) => {
        calls.push(c ?? {});
        if (calls.length === 1) throw new DOMException("unsupported sampleRate", "OverconstrainedError");
        return fakeStream;
      },
    });
    expect(stream).toBe(fakeStream);
    expect(calls).toEqual([
      { audio: TALKBACK_AUDIO_CONSTRAINTS, video: false },
      { audio: true, video: false },
    ]);
  });

  test("does not swallow permission denials", async () => {
    let count = 0;
    await expect(
      requestTalkbackMicrophone({
        getUserMedia: async () => {
          count += 1;
          throw new DOMException("denied", "NotAllowedError");
        },
      }),
    ).rejects.toThrow("denied");
    expect(count).toBe(1);
  });
});
