import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn,
}));

vi.mock("@/lib/repositories/trainingPlan.repository", () => ({
  findAllPlans: vi.fn(),
  findPlanByIdOrSlug: vi.fn(),
}));

vi.mock("@/lib/repositories/exercise.repository", () => ({
  findExerciseByName: vi.fn(),
}));

import { findExerciseByName } from "@/lib/repositories/exercise.repository";
import {
  findAllPlans,
  findPlanByIdOrSlug,
} from "@/lib/repositories/trainingPlan.repository";
import { getExerciseService } from "@/lib/services/exercise.service";
import {
  getRoutineService,
  listRoutinesService,
} from "@/lib/services/routine.service";

describe("service dummy fallback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("lists dummy routines when repository throws", async () => {
    vi.mocked(findAllPlans).mockRejectedValue(new Error("mongo down"));

    const result = await listRoutinesService();

    expect(result.meta.source).toBe("dummy");
    expect(result.data.length).toBeGreaterThan(0);
    expect(result.data[0]?.slug).toBe("conditioning-recomposition-8-week");
  });

  it("lists dummy routines when collection is empty", async () => {
    vi.mocked(findAllPlans).mockResolvedValue([]);

    const result = await listRoutinesService();

    expect(result.meta.source).toBe("dummy");
    expect(result.data[0]?.title).toBe("8-Week Conditioning and Recomposition");
  });

  it("returns database list when plans exist", async () => {
    vi.mocked(findAllPlans).mockResolvedValue([
      {
        _id: "abc",
        slug: "live-plan",
        title: "Live Plan",
        summary: "from db",
        days: {},
        tips: {},
      },
    ] as never);

    const result = await listRoutinesService();

    expect(result.meta.source).toBe("database");
    expect(result.data[0]?.slug).toBe("live-plan");
  });

  it("returns dummy exercise when repository throws", async () => {
    vi.mocked(findExerciseByName).mockRejectedValue(new Error("timeout"));

    const result = await getExerciseService("goblet-squat");

    expect(result?.meta.source).toBe("dummy");
    expect(result?.data).toMatchObject({
      name: "goblet-squat",
      type: "exercise",
    });
  });

  it("returns null when exercise missing from db and fixtures", async () => {
    vi.mocked(findExerciseByName).mockResolvedValue(null);

    const result = await getExerciseService("missing-move");

    expect(result).toBeNull();
  });

  it("falls back to dummy plan detail on miss", async () => {
    vi.mocked(findPlanByIdOrSlug).mockResolvedValue(null);

    const result = await getRoutineService(
      "conditioning-recomposition-8-week",
    );

    expect(result?.meta.source).toBe("dummy");
    expect(result?.data.slug).toBe("conditioning-recomposition-8-week");
  });
});
