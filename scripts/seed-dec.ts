/**
 * Seeds the December 2026 block (Hypertrophy-Focused Recomposition — Phase 2).
 * Spec: scripts/new-seed-dec.md. Data: src/lib/fixtures/dec-2026.fixtures.ts.
 *
 *   pnpm seed:dec              insert missing docs, apply catalog updates, skip existing plan
 *   pnpm seed:dec -- --force   also overwrite existing exercises/plan with the same name/slug
 *   pnpm seed:dec -- --dry-run validate only (no DB connection)
 *
 * Idempotent: re-running never creates duplicates.
 */
import {
  closeMongoConnection,
  validateMongoConnection,
} from "../src/lib/db/client";
import { WEEKDAYS } from "../src/lib/db/collections";
import {
  decCatalogUpdates,
  decExercises,
  decPlans,
} from "../src/lib/fixtures/dec-2026.fixtures";
import { dummyExercises } from "../src/lib/fixtures/gym.fixtures";
import {
  ensureExerciseIndexes,
  findExerciseByName,
  insertExercise,
  updateExercise,
} from "../src/lib/repositories/exercise.repository";
import {
  ensurePlanIndexes,
  findPlanByIdOrSlug,
  insertPlan,
  updatePlan,
} from "../src/lib/repositories/trainingPlan.repository";
import {
  exerciseDocumentSchema,
  exerciseNameParamSchema,
  type ExerciseDocument,
} from "../src/lib/schemas/exercise.schema";
import { trainingPlanDocumentSchema } from "../src/lib/schemas/routine.schema";

type CatalogEntry = Pick<ExerciseDocument, "type" | "exercises">;
type Lookup = (name: string) => Promise<CatalogEntry | null>;

function validateShapes(): void {
  const names = new Set<string>();
  for (const entry of [...decExercises, ...decCatalogUpdates]) {
    exerciseDocumentSchema.omit({ _id: true }).parse(entry);
    exerciseNameParamSchema.parse(entry.name);
    if (names.has(entry.name)) {
      throw new Error(`duplicate catalog entry in dec fixtures: ${entry.name}`);
    }
    names.add(entry.name);
  }
  for (const plan of decPlans) {
    trainingPlanDocumentSchema.omit({ _id: true }).parse(plan);
    const missingDays = WEEKDAYS.filter((day) => !plan.days[day]);
    if (missingDays.length > 0) {
      throw new Error(`${plan.slug} is missing days: ${missingDays.join(", ")}`);
    }
  }
}

/** Dec fixtures take precedence over the lookup (DB or base fixtures). */
function withLocal(lookup: Lookup): Lookup {
  const local = new Map<string, CatalogEntry>(
    [...decExercises, ...decCatalogUpdates].map((e) => [e.name, e]),
  );
  return async (name) => local.get(name) ?? (await lookup(name));
}

async function validateReferences(baseLookup: Lookup): Promise<void> {
  const lookup = withLocal(baseLookup);
  const problems: string[] = [];

  async function expect(name: string, type: "exercise" | "subplan", usedBy: string) {
    if (!exerciseNameParamSchema.safeParse(name).success) {
      problems.push(`"${name}" (used by ${usedBy}) is not URL-safe`);
      return null;
    }
    const entry = await lookup(name);
    if (!entry) {
      problems.push(`${type} "${name}" (used by ${usedBy}) not found`);
    } else if (entry.type !== type) {
      problems.push(`"${name}" (used by ${usedBy}) is a ${entry.type}, expected ${type}`);
    }
    return entry;
  }

  for (const plan of decPlans) {
    for (const [day, slot] of Object.entries(plan.days)) {
      if (!slot) continue;
      const usedBy = `${plan.slug}.${day}`;
      for (const name of slot.exerciseNames) {
        await expect(name, "exercise", usedBy);
      }
      if (slot.subplanName) {
        const subplan = await expect(slot.subplanName, "subplan", usedBy);
        for (const name of subplan?.exercises ?? []) {
          await expect(name, "exercise", `subplan ${slot.subplanName}`);
        }
      }
    }
  }

  if (problems.length > 0) {
    throw new Error(`unresolved references:\n  ${problems.join("\n  ")}`);
  }
}

async function seedExercises(force: boolean): Promise<void> {
  await ensureExerciseIndexes();

  for (const exercise of decExercises) {
    const existing = await findExerciseByName(exercise.name);
    if (!existing) {
      await insertExercise(exercise);
      console.info(`[seed:dec] inserted exercise ${exercise.name}`);
      continue;
    }
    if (!force) {
      console.info(`[seed:dec] skip existing exercise ${exercise.name}`);
      continue;
    }
    const { name: _name, ...rest } = exercise;
    await updateExercise(exercise.name, rest);
    console.info(`[seed:dec] updated exercise ${exercise.name}`);
  }

  for (const entry of decCatalogUpdates) {
    const { name, ...rest } = entry;
    const updated = await updateExercise(name, rest);
    if (!updated) {
      await insertExercise(entry);
      console.info(`[seed:dec] inserted ${entry.type} ${name}`);
    } else {
      console.info(`[seed:dec] synced ${entry.type} ${name}`);
    }
  }
}

async function seedPlans(force: boolean): Promise<void> {
  await ensurePlanIndexes();

  for (const plan of decPlans) {
    const existing = await findPlanByIdOrSlug(plan.slug);
    if (!existing) {
      await insertPlan(plan);
      console.info(`[seed:dec] inserted plan ${plan.slug}`);
      continue;
    }
    if (!force) {
      console.info(`[seed:dec] skip existing plan ${plan.slug}`);
      continue;
    }
    const { slug: _slug, ...rest } = plan;
    await updatePlan(plan.slug, rest);
    console.info(`[seed:dec] updated plan ${plan.slug}`);
  }
}

async function main(): Promise<void> {
  const force =
    process.argv.includes("--force") || process.env.SEED_FORCE === "true";
  const dryRun = process.argv.includes("--dry-run");

  validateShapes();

  if (dryRun) {
    const base = new Map(dummyExercises.map((e) => [e.name, e]));
    await validateReferences(async (name) => base.get(name) ?? null);
    console.info(
      `[seed:dec] dry run OK: ${decExercises.length} new exercises, ${decCatalogUpdates.length} catalog update(s), ${decPlans.length} plan(s); all 7 days present and all references resolve`,
    );
    return;
  }

  const ok = await validateMongoConnection();
  if (!ok) {
    throw new Error("MongoDB connection validation failed; aborting seed");
  }

  // Abort before writing anything if the plan points at entries the DB doesn't have.
  await validateReferences(findExerciseByName);

  await seedExercises(force);
  await seedPlans(force);
  console.info(`[seed:dec] complete (force=${force})`);
}

main()
  .catch((error: unknown) => {
    console.error("[seed:dec] failed", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeMongoConnection();
  });
