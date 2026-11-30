import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiClientError, fetchJson, parseApiEnvelope } from "./client";

describe("parseApiEnvelope", () => {
  it("returns data from a success envelope", () => {
    const result = parseApiEnvelope<{ id: string }>(200, {
      ok: true,
      data: { id: "abc" },
      meta: { source: "dummy" },
    });

    expect(result.data).toEqual({ id: "abc" });
    expect(result.meta).toEqual({ source: "dummy" });
  });

  it("throws ApiClientError for error envelopes", () => {
    expect(() =>
      parseApiEnvelope(404, {
        ok: false,
        error: { code: "NOT_FOUND", message: "Routine not found" },
      }),
    ).toThrow(ApiClientError);

    try {
      parseApiEnvelope(404, {
        ok: false,
        error: { code: "NOT_FOUND", message: "Routine not found" },
      });
    } catch (error) {
      expect(error).toBeInstanceOf(ApiClientError);
      const clientError = error as ApiClientError;
      expect(clientError.status).toBe(404);
      expect(clientError.code).toBe("NOT_FOUND");
      expect(clientError.message).toBe("Routine not found");
    }
  });

  it("handles envelope 429 rate limit responses", () => {
    expect(() =>
      parseApiEnvelope(429, {
        ok: false,
        error: { code: "RATE_LIMITED", message: "Rate limit exceeded" },
      }),
    ).toThrow(ApiClientError);

    try {
      parseApiEnvelope(429, {
        ok: false,
        error: { code: "RATE_LIMITED", message: "Rate limit exceeded" },
      });
    } catch (error) {
      const clientError = error as ApiClientError;
      expect(clientError.status).toBe(429);
      expect(clientError.code).toBe("RATE_LIMITED");
      expect(clientError.message).toBe("Rate limit exceeded");
    }
  });

  it("handles legacy non-envelope 429 responses", () => {
    expect(() =>
      parseApiEnvelope(429, { error: "Rate limit exceeded" }),
    ).toThrow(ApiClientError);

    try {
      parseApiEnvelope(429, { error: "Rate limit exceeded" });
    } catch (error) {
      const clientError = error as ApiClientError;
      expect(clientError.status).toBe(429);
      expect(clientError.code).toBe("RATE_LIMITED");
      expect(clientError.message).toBe("Rate limit exceeded");
    }
  });

  it("rejects unexpected shapes", () => {
    expect(() => parseApiEnvelope(200, { hello: "world" })).toThrow(
      ApiClientError,
    );
  });
});

describe("fetchJson", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("maps abort to TIMEOUT", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, init?: RequestInit) => {
        return new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => {
            const error = new Error("Aborted");
            error.name = "AbortError";
            reject(error);
          });
        });
      }),
    );

    await expect(fetchJson("/api/routines", { timeoutMs: 10 })).rejects.toMatchObject(
      {
        code: "TIMEOUT",
        status: 0,
      },
    );
  });

  it("maps network failures to NETWORK", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))),
    );

    await expect(fetchJson("/api/routines")).rejects.toMatchObject({
      code: "NETWORK",
      status: 0,
    });
  });
});
