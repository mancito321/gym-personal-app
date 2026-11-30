/**
 * Seeds the December 2026 block (Athletic Recomposition - Phase 2).
 * Notes: scripts/new-seed-dec.md. Data: src/lib/fixtures/dec-2026.fixtures.ts.
 *
 *   pnpm seed:dec              insert new exercises + plan, skip existing ones
 *   pnpm seed:dec -- --force   overwrite existing docs with the same name/slug
 *   pnpm seed:dec -- --dry-run validate only (no DB connection)
 */
import {
  closeMongoConnection,
  validateMongoConnection,
} from "../src/lib/db/client";
import {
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
import { exerciseDocumentSchema } from "../src/lib/schemas/exercise.schema";
import { trainingPlanDocumentSchema } from "../src/lib/schemas/routine.schema";

type Ref = { name: string; type: "exercise" | "subplan"; usedBy: string };

function collectReferences(): Ref[] {
  const refs: Ref[] = [];
  for (const plan of decPlans) {
    for (const [day, slot] of Object.entries(plan.days)) {
      if (!slot) continue;
      const usedBy = `${plan.slug}.${day}`;
      for (const name of slot.exerciseNames) {
        refs.push({ name, type: "exercise", usedBy });
      }
      if (slot.subplanName) {
        refs.push({ name: slot.subplanName, type: "subplan", usedBy });
      }
    }
  }
  return refs;
}

function validateShapes(): void {
  const names = new Set<string>();
  for (const exercise of decExercises) {
    exerciseDocumentSchema.omit({ _id: true }).parse(exercise);
    if (names.has(exercise.name)) {
      throw new Error(`duplicate exercise in dec fixtures: ${exercise.name}`);
    }
    names.add(exercise.name);
  }
  for (const plan of decPlans) {
    trainingPlanDocumentSchema.omit({ _id: true }).parse(plan);
  }
}

/** Resolves each reference against the dec fixtures plus a lookup (DB or static fixtures). */
async function validateReferences(
  lookup: (name: string) => Promise<{ type: string } | null>,
): Promise<void> {
  const local = new Map(decExercises.map((e) => [e.name, e.type]));
  const missing: string[] = [];

  for (const ref of collectReferences()) {
    const type = local.get(ref.name) ?? (await lookup(ref.name))?.type;
    if (!type) {
      missing.push(`${ref.type} "${ref.name}" (used by ${ref.usedBy}) not found`);
    } else if (type !== ref.type) {
      missing.push(`"${ref.name}" (used by ${ref.usedBy}) is a ${type}, expected ${ref.type}`);
    }
  }

  if (missing.length > 0) {
    throw new Error(`unresolved references:\n  ${missing.join("\n  ")}`);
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
      `[seed:dec] dry run OK: ${decExercises.length} new exercises, ${decPlans.length} plan(s), all references resolve against fixtures`,
    );
    return;
  }

  const ok = await validateMongoConnection();
  if (!ok) {
    throw new Error("MongoDB connection validation failed; aborting seed");
  }

  // Abort before writing anything if the plan points at exercises the DB doesn't have.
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
