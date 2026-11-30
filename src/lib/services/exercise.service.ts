import { unstable_cache } from "next/cache";
import type { ApiMeta } from "@/lib/schemas/api.schema";
import {
  toExerciseResponse,
  type ExerciseResponse,
} from "@/lib/schemas/exercise.schema";
import { dummyExercises } from "@/lib/fixtures/gym.fixtures";
import { findExerciseByName } from "@/lib/repositories/exercise.repository";

export type ExerciseResult = {
  data: ExerciseResponse;
  meta: ApiMeta;
};

const REVALIDATE_SECONDS = 3600;

function dummyByName(name: string): ExerciseResponse | null {
  const doc = dummyExercises.find((item) => item.name === name);
  if (!doc) {
    return null;
  }
  return toExerciseResponse(doc);
}

/** Cached DB read — throws on miss/failure so dummy is never cached. */
const loadExerciseFromDb = (name: string) =>
  unstable_cache(
    async (): Promise<ExerciseResponse> => {
      const exercise = await findExerciseByName(name);
      if (!exercise) {
        throw new Error(`exercise not found: ${name}`);
      }
      return toExerciseResponse(exercise);
    },
    ["exercise", name],
    { revalidate: REVALIDATE_SECONDS, tags: [`exercise:${name}`] },
  )();

export async function getExerciseService(
  name: string,
): Promise<ExerciseResult | null> {
  try {
    const data = await loadExerciseFromDb(name);
    return { data, meta: { source: "database" } };
  } catch (error) {
    console.warn("[exercises] lookup fallback", error);
    const data = dummyByName(name);
    return data ? { data, meta: { source: "dummy" } } : null;
  }
}
