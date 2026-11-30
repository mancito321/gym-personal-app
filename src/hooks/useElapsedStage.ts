"use client";

import { useEffect, useState } from "react";

export type ElapsedStage = "loading" | "slow" | "timeout";

const SLOW_MS = 3_000;
const TIMEOUT_MS = 15_000;

/** Pure helper for stage from elapsed milliseconds. */
export function stageFromElapsed(
  elapsedMs: number,
  slowMs = SLOW_MS,
  timeoutMs = TIMEOUT_MS,
): ElapsedStage {
  if (elapsedMs >= timeoutMs) return "timeout";
  if (elapsedMs >= slowMs) return "slow";
  return "loading";
}

/**
 * Progresses loading → slow (3s) → timeout (15s) while `active` is true.
 * Resets when `active` becomes false.
 */
export function useElapsedStage(
  active: boolean,
  slowMs = SLOW_MS,
  timeoutMs = TIMEOUT_MS,
): ElapsedStage {
  const [stage, setStage] = useState<ElapsedStage>("loading");

  useEffect(() => {
    if (!active) return;

    const resetId = window.setTimeout(() => setStage("loading"), 0);
    const slowId = window.setTimeout(() => setStage("slow"), slowMs);
    const timeoutId = window.setTimeout(() => setStage("timeout"), timeoutMs);

    return () => {
      window.clearTimeout(resetId);
      window.clearTimeout(slowId);
      window.clearTimeout(timeoutId);
    };
  }, [active, slowMs, timeoutMs]);

  if (!active) return "loading";
  return stage;
}
