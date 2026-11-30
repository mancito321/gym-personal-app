import { describe, expect, it } from "vitest";
import { stageFromElapsed } from "./useElapsedStage";

describe("stageFromElapsed", () => {
  it("returns loading before the slow threshold", () => {
    expect(stageFromElapsed(0)).toBe("loading");
    expect(stageFromElapsed(2999)).toBe("loading");
  });

  it("returns slow between thresholds", () => {
    expect(stageFromElapsed(3000)).toBe("slow");
    expect(stageFromElapsed(14999)).toBe("slow");
  });

  it("returns timeout at or after 15s", () => {
    expect(stageFromElapsed(15000)).toBe("timeout");
    expect(stageFromElapsed(20000)).toBe("timeout");
  });

  it("respects custom thresholds", () => {
    expect(stageFromElapsed(100, 50, 200)).toBe("slow");
    expect(stageFromElapsed(200, 50, 200)).toBe("timeout");
  });
});
