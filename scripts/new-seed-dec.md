# Task: Create Phase 2 — Hypertrophy-Focused Recomposition Training Plan

## 1. Objective

Create a new training plan and any missing exercise catalog entries using the application's existing schema and seed conventions.

This plan replaces the previous conditioning-focused routine as the active training program. Do not delete existing plans or exercises.

**Plan slug:** `hypertrophy-recomposition-phase-2`

**Title:** Hypertrophy-Focused Recomposition — Phase 2

**Duration:** 8 weeks, followed by a progress evaluation.

### Athlete profile

- Age: 31
- Height: 164 cm
- Current weight: 67.5 kg
- Previous weight: 67 kg
- Current physique: Relatively low muscle mass, with fat concentrated around the torso
- Gym experience: Previously intermittent, now training consistently 3 times per week
- Bouldering: Once weekly
- Strength progression: Improving
- Visual progress: Some noticeable muscle development and improved proportions
- Recovery: Mixed
- Waist measurement: Not yet available

### Primary goals

1. Build noticeable muscle, particularly in the shoulders, upper chest, lats, arms, glutes, and legs.
2. Improve overall body proportions.
3. Gradually reduce abdominal fat without aggressive dieting.
4. Improve strength through progressive overload.
5. Continue weekly bouldering.
6. Develop excellent full-body flexibility.
7. Avoid excessive fatigue and improve recovery.

**Important:** This is a hypertrophy-focused recomposition phase, not a bulk. Maintain approximately maintenance calories initially.

---

## 2. Existing data schema

### Training plan

```ts
{
  slug: string;
  title: string;
  summary?: string;
  days: {
    monday?: TrainingDay;
    tuesday?: TrainingDay;
    wednesday?: TrainingDay;
    thursday?: TrainingDay;
    friday?: TrainingDay;
    saturday?: TrainingDay;
    sunday?: TrainingDay;
  };
  tips: {
    comments?: string;
    diet?: string;
    progressionHandling?: string;
    importantNotes?: string;
  };
}
```

### Training day

```ts
{
  exerciseNames: string[];
  subplanName?: string;
  comments?: string;
}
```

### Exercise catalog

Regular exercises:

```ts
{
  type: "exercise";
  name: string;
  description: string;
  howTo: string;
}
```

Subplans:

```ts
{
  type: "subplan";
  name: string;
  description?: string;
  exercises: string[];
  comments?: string;
}
```

### Schema constraints

- Exercise names must be unique and URL-safe.
- Exercise references must match existing or newly created catalog entries.
- Reuse existing exercises instead of creating duplicates.
- Subplans must use `type: "subplan"`.
- Do not introduce breaking schema changes.
- Store sets, repetitions, rest periods, intensity, and RIR in the day comments until the application supports structured prescriptions.
- Follow the repository's existing conventions for TypeScript or JSON seeds, exports, and database insertion.

---

## 3. Weekly training schedule

| Day | Activity | Focus |
|---|---|---|
| Monday | Full Body A | Chest, back, quads, shoulders |
| Tuesday | Mobility + walking | Recovery and flexibility |
| Wednesday | Bouldering | Climbing technique and strength |
| Thursday | Full Body B | Posterior chain and upper body |
| Friday | Recovery + flexibility | Dedicated mobility |
| Saturday | Full Body C | Full-body hypertrophy |
| Sunday | Rest or easy walking | Recovery |

Gym sessions should typically last 55–75 minutes.

### Monday — Full Body A

| Exercise | Sets | Reps |
|---|---:|---:|
| Squat or leg press | 3 | 8–10 |
| Barbell bench press | 3 | 6–10 |
| Chest-supported row | 3 | 8–12 |
| Cable lateral raise | 3 | 12–20 |
| Cable triceps pushdown | 2 | 10–15 |
| Dead bug | 2 | 10/side |

**Warm-up subplan:** `full-body-dynamic-warmup`

**Comments:** Use approximately 65–80% estimated 1RM for compound exercises, adjusted to achieve 2–3 RIR during the first two weeks. Rest 2–3 minutes for compounds and 60–120 seconds for isolation and core exercises.

### Tuesday — Mobility and aerobic recovery

- Easy walking: 30–40 minutes.
- Full-body flexibility routine: 20–30 minutes.

**Subplan:** `full-body-flexibility-routine`

Keep effort low. Avoid intense cardio.

### Wednesday — Bouldering

- Bouldering session: 60–90 minutes.
- Warm up progressively.
- Prioritize technique, foot placement, body positioning, and controlled movement.
- Avoid excessive repeated maximal attempts.
- Finish with gentle forearm, shoulder, lat, and hip mobility.

**Subplan:** `climbing-warmup`

If significant finger, elbow, or shoulder soreness remains, reduce pulling intensity during the next gym session.

### Thursday — Full Body B

| Exercise | Sets | Reps |
|---|---:|---:|
| Romanian deadlift | 3 | 8–10 |
| Incline dumbbell bench press | 3 | 8–12 |
| Lat pulldown | 3 | 8–12 |
| Bulgarian split squat | 2 | 10/leg |
| Rear delt fly | 2 | 12–20 |
| Pallof press | 2 | 12/side |

**Warm-up subplan:** `full-body-dynamic-warmup`

**Comments:** Use 2–3 RIR initially. Avoid failure on Romanian deadlifts and lat pulldowns. Reduce pulling volume when recovering poorly from bouldering.

### Friday — Recovery and flexibility

- Easy walking: 20–40 minutes.
- Dedicated flexibility training: 25–40 minutes.

**Subplan:** `full-body-flexibility-routine`

Prioritize hips, hamstrings, chest, shoulders, thoracic spine, and ankles.

### Saturday — Full Body C

| Exercise | Sets | Reps |
|---|---:|---:|
| Leg press | 3 | 10–12 |
| Machine shoulder press | 3 | 8–12 |
| Seated cable row | 2 | 10–12 |
| Seated leg curl | 3 | 10–15 |
| Cable lateral raise | 2 | 15–20 |
| Dumbbell hammer curl | 2 | 10–15 |
| Front plank | 2 | 30–45 seconds |

**Warm-up subplan:** `full-body-dynamic-warmup`

**Comments:** Focus on controlled hypertrophy work. Maintain good technique and avoid unnecessary failure. Increase repetitions before load.

### Sunday — Recovery

- Optional recovery walk: 20–40 minutes.
- Optional gentle mobility.
- Full rest when recovery is poor.

No mandatory strength training.

---

## 4. Training intensity and progression

### Strength and hypertrophy prescriptions

| Exercise category | Load | RIR |
|---|---|---|
| Compound movements | Approximately 65–80% estimated 1RM | 1–3 |
| Isolation movements | Load appropriate to prescribed reps | 1–3 |
| Core exercises | Bodyweight or manageable resistance | 2–3 |
| Bouldering | Mostly submaximal climbing | Avoid repeated failure |

Percentages are approximate. Actual loading should be determined using exercise technique, prescribed repetition range, and RIR.

### Double progression

Use this progression system:

1. Start with a weight that allows the lower end of the repetition range.
2. Maintain the same weight while gradually increasing repetitions.
3. When every set reaches the upper repetition limit with the required RIR, increase the weight.
4. After increasing weight, return toward the lower repetition limit.
5. Repeat.

Example:

```text
Incline dumbbell bench press: 3 x 8–12

Week 1: 16 kg — 8 / 8 / 8
Week 2: 16 kg — 10 / 9 / 9
Week 3: 16 kg — 11 / 11 / 10
Week 4: 16 kg — 12 / 12 / 12
Week 5: 18 kg — 8 / 8 / 8
```

Example weights are illustrative, not prescribed starting weights.

### Suggested weight increments

- Upper-body compound exercises: approximately 1–2.5 kg total, or the smallest practical increment.
- Lower-body compound exercises: approximately 2.5–5 kg.
- Isolation exercises: the smallest available increment.

Never increase weight at the expense of controlled technique.

### Eight-week structure

**Weeks 1–2:** Establish working loads. Maintain approximately 2–3 RIR.

**Weeks 3–4:** Progress repetitions and load. Approach 1–2 RIR when recovery permits.

**Weeks 5–7:** Continue progressive overload. Do not automatically increase sets. Add volume only if performance and recovery justify it.

**Week 8:** Evaluate accumulated fatigue. Deload if needed by reducing working sets by approximately 40–50% and avoiding near-failure training.

If recovery deteriorates before Week 8, deload earlier.

---

## 5. Flexibility requirements

Create or reuse a `full-body-flexibility-routine` subplan containing:

- Couch stretch
- Seated hamstring fold
- Frog stretch
- Butterfly stretch
- Deep squat hold
- Doorway chest stretch
- Child's pose lat stretch
- Thoracic rotations
- Knee-to-wall ankle mobility
- Wrist flexor stretch
- Wrist extensor stretch

Most static stretches should be performed for 30–60 seconds per side, with 1–2 rounds depending on available time.

Prioritize gradual improvements in comfortable range of motion, control, and consistency.

Do not force painful positions.

Long-term flexibility objectives include:

- Comfortable deep squat.
- Palms-to-floor hamstring mobility.
- Controlled overhead shoulder mobility.
- Improved hip adductor flexibility.
- Pancake and front-split progressions when adequate baseline mobility has been developed.

Continue dynamic mobility before gym sessions and longer static flexibility training afterward or on separate days.

---

## 6. Nutrition guidance

Store these recommendations in the training plan's `tips.diet`.

### Current strategy

**Maintenance calories initially. Do not begin an intentional bulk yet.**

Daily nutritional guidelines:

- Protein: 130–145 g.
- Fat: 55–70 g.
- Carbohydrates: Remaining calories.
- Water: Approximately 2–3 liters, adjusted for heat, sweat, and activity.
- Sleep: 7–9 hours.

Keep protein consistent and prioritize carbohydrates around lifting and climbing sessions.

Use 2–3 weeks of body-weight trends to evaluate caloric intake rather than relying on a single scale measurement.

Do not aggressively cut calories while recovery is mixed.

---

## 7. Progress monitoring

The plan should instruct the athlete to monitor:

**Weekly**
- Average body weight from 3–4 morning weigh-ins.
- Waist circumference at the navel.
- Training loads and completed repetitions.
- Repetitions in reserve.
- Sleep and fatigue.
- Climbing recovery.

**Every four weeks**
- Front, side, and back progress photos under consistent conditions.
- Waist measurement trends.
- Strength progression.
- Subjective muscle development.
- Overall recovery.

### Four-week evaluation rules

**Case A: Waist decreasing, strength improving, recovery good**

Continue recomposition at approximately maintenance calories.

**Case B: Waist stable, strength improving, recovery good**

Continue hypertrophy. Consider a small calorie surplus of 100–200 kcal/day if maximizing muscle gain is now the priority.

**Case C: Waist increasing consistently**

Reassess caloric intake, activity, and measurement consistency before increasing calories.

**Case D: Strength plateauing and recovery poor**

Reduce training volume or implement a deload before adding exercises or increasing intensity.

---

## 8. Seed implementation requirements

1. Inspect existing seed structure and naming conventions.
2. Identify existing catalog exercises and subplans.
3. Reuse matching entries.
4. Create only missing exercises and subplans.
5. Create the training plan using the exact slug `hypertrophy-recomposition-phase-2`.
6. Preserve all existing training plans and catalog entries.
7. Ensure all `exerciseNames` and `subplanName` references resolve.
8. Avoid duplicate names.
9. Ensure seed execution is idempotent.
10. Follow the application's current seed execution process.
11. Do not modify database models or unrelated application functionality.

### Validation

Verify that:

- The training plan contains all seven weekdays.
- Each scheduled exercise resolves to a catalog entry of type `exercise`.
- Each referenced subplan exists with type `subplan`.
- Each subplan's exercise references resolve.
- Every exercise name is URL-safe.
- All exercises contain useful descriptions and instructions.
- Daily comments include the intended workout prescriptions.
- Tips include diet, progression, recovery, and monitoring guidance.
- Re-running the seed does not create duplicate records.

## Expected result

A fully seeded **Hypertrophy-Focused Recomposition — Phase 2** training plan that appears in the existing application and can be used immediately for workout tracking.

The plan should emphasize sustainable muscle development, progressive overload, flexibility, recovery, and bouldering compatibility without prematurely transitioning to a calorie-surplus bulk.

---

## Seeding (implementation notes)

- Data: [`src/lib/fixtures/dec-2026.fixtures.ts`](../src/lib/fixtures/dec-2026.fixtures.ts)
- Script: [`scripts/seed-dec.ts`](./seed-dec.ts)

```bash
pnpm seed:dec -- --dry-run   # validate against fixtures, no DB connection
pnpm seed:dec                # insert plan + sync catalog updates; idempotent
pnpm seed:dec -- --force     # also overwrite the plan if it already exists
```

Requires `.env` with `MONGODB_URI` and `MONGODB_DB`.

- **No new exercises.** Every exercise in the plan already exists in the catalog. "Squat or leg press" on Monday uses `back-squat`; the day comments note leg press as the alternative.
- **One catalog update:** `full-body-flexibility-routine` gains `butterfly-stretch` to match §5 (also updated in `gym.fixtures.ts`).
- **Sunday** has `recovery-walk` and no subplan, since the mobility is optional.
- Before writing, the script checks: all seven days present; every exercise resolves to type `exercise`; every subplan resolves to type `subplan` and its own exercises resolve; all names are URL-safe.
