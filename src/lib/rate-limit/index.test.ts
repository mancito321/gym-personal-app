import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { clientKey, rateLimit } from "./index";
import { clearCacheStore, cacheStoreSize, setCacheItem } from "./cache-store";

function requestWithHeaders(headers: Record<string, string>): NextRequest {
  return new NextRequest("http://localhost/api/routines", { headers });
}

describe("clientKey", () => {
  it("uses the first x-forwarded-for hop", () => {
    const req = requestWithHeaders({
      "x-forwarded-for": "1.2.3.4, 5.6.7.8",
    });
    expect(clientKey(req)).toBe("1.2.3.4");
  });

  it("falls back to x-real-ip", () => {
    const req = requestWithHeaders({ "x-real-ip": "9.9.9.9" });
    expect(clientKey(req)).toBe("9.9.9.9");
  });

  it("falls back to unknown", () => {
    const req = requestWithHeaders({});
    expect(clientKey(req)).toBe("unknown");
  });
});

describe("rateLimit", () => {
  beforeEach(() => {
    clearCacheStore();
    vi.stubEnv("RATE_LIMIT_MAX_REQUESTS", "3");
    vi.stubEnv("RATE_LIMIT_WINDOW_MS", "60000");
  });

  afterEach(() => {
    clearCacheStore();
    vi.unstubAllEnvs();
  });

  it("allows requests under the limit and tracks remaining", () => {
    const req = requestWithHeaders({ "x-forwarded-for": "1.1.1.1" });
    const first = rateLimit(req);
    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(2);

    const second = rateLimit(req);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(1);
  });

  it("blocks when the limit is reached", () => {
    const req = requestWithHeaders({ "x-forwarded-for": "2.2.2.2" });
    rateLimit(req);
    rateLimit(req);
    rateLimit(req);
    const blocked = rateLimit(req);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("resets after the window expires", () => {
    const now = Date.now();
    vi.setSystemTime(now);
    const req = requestWithHeaders({ "x-forwarded-for": "3.3.3.3" });
    rateLimit(req);
    rateLimit(req);
    rateLimit(req);
    expect(rateLimit(req).allowed).toBe(false);

    vi.setSystemTime(now + 60_001);
    expect(rateLimit(req).allowed).toBe(true);
    vi.useRealTimers();
  });

  it("caps map growth", () => {
    for (let i = 0; i < 5_010; i++) {
      setCacheItem(`key-${i}`, { timestamp: Date.now(), count: 1 });
    }
    expect(cacheStoreSize()).toBeLessThanOrEqual(5_000);
  });
});
