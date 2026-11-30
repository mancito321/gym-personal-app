# December 2026 seed — Athletic Recomposition Phase 2

Follows `athletic-recomposition-phase-1`. An 8-week block that starts the first Monday of December 2026 (Dec 7) and runs to the end of January 2027.

- Data: [`src/lib/fixtures/dec-2026.fixtures.ts`](../src/lib/fixtures/dec-2026.fixtures.ts)
- Script: [`scripts/seed-dec.ts`](./seed-dec.ts)

## Run

```bash
pnpm seed:dec -- --dry-run   # validate fixtures + references, no DB connection
pnpm seed:dec                # insert new exercises and the plan; skips existing docs
pnpm seed:dec -- --force     # overwrite docs with the same name/slug
```

Requires `.env` with `MONGODB_URI` and `MONGODB_DB`. Run the base `pnpm seed` first: the plan reuses many Phase 1 exercises and subplans. The script checks that every referenced name exists in the DB before it writes anything.

## What gets added

**Plan:** `athletic-recomposition-phase-2` (title "Athletic Recomposition - Phase 2")

**New exercises (8):**

| Name | Used on |
| --- | --- |
| `incline-barbell-bench-press` | Mon (replaces flat bench as the main press) |
| `weighted-pull-up` | Mon (replaces the strength-day lat pulldown) |
| `seated-dumbbell-shoulder-press` | Mon (replaces standing OHP) |
| `low-to-high-cable-fly` | Thu (upper-chest isolation) |
| `hanging-leg-raise` | Tue (progression from hanging knee raise) |
| `dumbbell-reverse-lunge` | Tue (replaces walking lunge) |
| `hack-squat` | Fri (replaces leg press; leg press is the fallback) |
| `seated-calf-raise` | Fri (soleus focus) |

No new subplans: it reuses `upper-body-dynamic-warmup`, `lower-body-dynamic-warmup`, `climbing-warmup`, `maximum-flexibility-routine` and `posture-and-mobility-routine`.

## Weekly layout

| Day | Focus | Key changes vs Phase 1 |
| --- | --- | --- |
| Mon | Upper strength | Incline barbell 4x4-6, weighted pull-up 4x4-6, lateral raises added |
| Tue | Lower strength | Squat 4x4-5 @ 82-87%, reverse lunge, hanging leg raise |
| Wed | Bouldering | Limit-bouldering block in weeks 4-7 |
| Thu | Upper hypertrophy | Low-to-high fly added, lateral raises 5 sets, machine press removed |
| Fri | Lower hypertrophy | Hack squat, paused hip thrust 4 sets, seated calf raise |
| Sat | Zone 2 + max flexibility | 40-60 min, longer holds |
| Sun | Recovery walk + posture | Rest day allowed during holidays |

## Block periodization (not stored as separate fields — lives in `tips.progressionHandling`)

- Weeks 1-3: accumulation — strength lifts at ~78-82% 1RM, 2 RIR
- Weeks 4-7: intensification — strength lifts at ~82-87% 1RM, 1-2 RIR
- Week 8: deload — ~65-70% 1RM, half the sets

Holiday weeks (Dec 21 – Jan 3): if a week gets interrupted, run Mon/Tue/Thu only and repeat that week instead of moving on.
