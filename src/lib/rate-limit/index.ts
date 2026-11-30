import {
  getCacheItem,
  setCacheItem,
  deleteCacheItem,
  sweepExpired,
} from "./cache-store";
import type { NextRequest } from "next/server";

const DEFAULT_MAX_REQUESTS = 200;
const DEFAULT_WINDOW_MS = 60_000;

export type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
};

function readPositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getRateLimitConfig() {
  return {
    maxRequests: readPositiveInt(
      process.env.RATE_LIMIT_MAX_REQUESTS,
      DEFAULT_MAX_REQUESTS,
    ),
    windowMs: readPositiveInt(
      process.env.RATE_LIMIT_WINDOW_MS,
      DEFAULT_WINDOW_MS,
    ),
  };
}

/** First XFF hop (Vercel), then x-real-ip, then unknown. */
export function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function rateLimit(request: NextRequest): RateLimitResult {
  const key = clientKey(request);
  const { maxRequests, windowMs } = getRateLimitConfig();
  const currentTime = Date.now();

  sweepExpired(windowMs, currentTime);

  const item = getCacheItem(key);
  if (item) {
    if (item.timestamp + windowMs > currentTime && item.count >= maxRequests) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((item.timestamp + windowMs - currentTime) / 1000),
      );
      return {
        allowed: false,
        limit: maxRequests,
        remaining: 0,
        retryAfterSeconds,
      };
    }
    if (item.timestamp + windowMs <= currentTime) {
      deleteCacheItem(key);
    }
  }

  const existing = getCacheItem(key);
  if (existing) {
    existing.count++;
  } else {
    setCacheItem(key, { timestamp: currentTime, count: 1 });
  }

  const count = getCacheItem(key)?.count ?? 1;
  return {
    allowed: true,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - count),
    retryAfterSeconds: 0,
  };
}

export function rateLimitHeaders(result: RateLimitResult): HeadersInit {
  const headers: Record<string, string> = {
    "RateLimit-Limit": String(result.limit),
    "RateLimit-Remaining": String(result.remaining),
  };
  if (!result.allowed) {
    headers["Retry-After"] = String(result.retryAfterSeconds);
  }
  return headers;
}
