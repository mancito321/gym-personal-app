import { unstable_cache } from "next/cache";
import type { ApiMeta } from "@/lib/schemas/api.schema";
import {
  toRoutineDetail,
  toRoutineListItem,
  type RoutineDetail,
  type RoutineListItem,
} from "@/lib/schemas/routine.schema";
import { dummyPlans } from "@/lib/fixtures/gym.fixtures";
import {
  findAllPlans,
  findPlanByIdOrSlug,
} from "@/lib/repositories/trainingPlan.repository";

export type RoutinesResult<T> = {
  data: T;
  meta: ApiMeta;
};

const REVALIDATE_SECONDS = 3600;

function dummyList(): RoutineListItem[] {
  return dummyPlans.map((plan) =>
    toRoutineListItem({ ...plan, _id: plan.slug }),
  );
}

function dummyDetail(idOrSlug: string): RoutineDetail | null {
  const plan = dummyPlans.find((item) => item.slug === idOrSlug);
  if (!plan) {
    return null;
  }
  return toRoutineDetail({ ...plan, _id: plan.slug });
}

/** Cached DB read — throws on empty/failure so dummy is never cached. */
const loadPlansFromDb = unstable_cache(
  async (): Promise<RoutineListItem[]> => {
    const plans = await findAllPlans();
    if (plans.length === 0) {
      throw new Error("empty training_plans collection");
    }
    return plans.map((plan) => toRoutineListItem(plan));
  },
  ["routines-list"],
  { revalidate: REVALIDATE_SECONDS, tags: ["routines"] },
);

const loadPlanFromDb = (idOrSlug: string) =>
  unstable_cache(
    async (): Promise<RoutineDetail> => {
      const plan = await findPlanByIdOrSlug(idOrSlug);
      if (!plan) {
        throw new Error(`plan not found: ${idOrSlug}`);
      }
      return toRoutineDetail(plan);
    },
    ["routine-detail", idOrSlug],
    { revalidate: REVALIDATE_SECONDS, tags: ["routines", `routine:${idOrSlug}`] },
  )();

export async function listRoutinesService(): Promise<
  RoutinesResult<RoutineListItem[]>
> {
  try {
    const data = await loadPlansFromDb();
    return { data, meta: { source: "database" } };
  } catch (error) {
    console.warn("[routines] using dummy fixtures", error);
    return { data: dummyList(), meta: { source: "dummy" } };
  }
}

export async function getRoutineService(
  idOrSlug: string,
): Promise<RoutinesResult<RoutineDetail> | null> {
  try {
    const data = await loadPlanFromDb(idOrSlug);
    return { data, meta: { source: "database" } };
  } catch (error) {
    console.warn("[routines] detail fallback", error);
    const data = dummyDetail(idOrSlug);
    return data ? { data, meta: { source: "dummy" } } : null;
  }
}
