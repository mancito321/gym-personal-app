import type { ExerciseDocument } from "@/lib/schemas/exercise.schema";
import type { TrainingPlanDocument } from "@/lib/schemas/routine.schema";

/**
 * December 2026 block — Hypertrophy-Focused Recomposition, Phase 2.
 * Source spec: scripts/new-seed-dec.md. Seeded by scripts/seed-dec.ts.
 *
 * Every exercise the plan references already exists in the catalog
 * (gym.fixtures.ts), so no new exercises are created.
 */
export const decExercises: Omit<ExerciseDocument, "_id">[] = [];

/**
 * Existing catalog entries this block changes. Applied with an idempotent
 * update. Spec §5 requires the flexibility routine to include butterfly-stretch.
 * Keep in sync with the same entry in gym.fixtures.ts.
 */
export const decCatalogUpdates: Omit<ExerciseDocument, "_id">[] = [
  {
    type: "subplan",
    name: "full-body-flexibility-routine",
    description:
      "A 20-30 minute flexibility routine emphasizing hips, hamstrings, adductors, shoulders, chest, ankles, and climbing-related forearm mobility.",
    exercises: [
      "couch-stretch",
      "seated-hamstring-fold",
      "frog-stretch",
      "butterfly-stretch",
      "deep-squat-hold",
      "doorway-chest-stretch",
      "childs-pose-lat-stretch",
      "thoracic-rotation",
      "knee-to-wall-ankle-mobility",
      "wrist-flexor-stretch",
      "wrist-extensor-stretch",
    ],
    comments:
      "Perform one or two rounds depending on available time. Hold most static stretches for approximately 30-60 seconds per side. Use slow breathing and mild-to-moderate stretch intensity. Do not bounce or force painful positions. Prioritize gradual improvements in comfortable range of motion, control, and consistency. Long-term objectives: comfortable deep squat, palms-to-floor hamstring mobility, controlled overhead shoulder mobility, improved hip adductor flexibility, and pancake and front-split progressions once adequate baseline mobility has been developed.",
  },
];

export const decPlans: Omit<TrainingPlanDocument, "_id">[] = [
  {
    slug: "hypertrophy-recomposition-phase-2",
    title: "Hypertrophy-Focused Recomposition — Phase 2",
    summary:
      "An 8-week hypertrophy-focused recomposition phase with three full-body gym sessions, weekly bouldering, and dedicated flexibility and recovery days. Built to add noticeable muscle to the shoulders, upper chest, lats, arms, glutes, and legs, improve proportions and strength through progressive overload, and gradually reduce abdominal fat at maintenance calories. This is not a bulk. Followed by a progress evaluation.",
    days: {
      monday: {
        exerciseNames: [
          "back-squat",
          "barbell-bench-press",
          "chest-supported-row",
          "cable-lateral-raise",
          "cable-triceps-pushdown",
          "dead-bug",
        ],
        subplanName: "full-body-dynamic-warmup",
        comments:
          "Full Body A: chest, back, quads, shoulders. Squat or leg press: 3 x 8-10. Barbell bench press: 3 x 6-10. Chest-supported row: 3 x 8-12. Cable lateral raise: 3 x 12-20. Cable triceps pushdown: 2 x 10-15. Dead bug: 2 x 10 per side. Use approximately 65-80% estimated 1RM for compound exercises, adjusted to achieve 2-3 RIR during the first two weeks. Rest 2-3 minutes for compounds and 60-120 seconds for isolation and core exercises.",
      },
      tuesday: {
        exerciseNames: ["recovery-walk"],
        subplanName: "full-body-flexibility-routine",
        comments:
          "Mobility and aerobic recovery. Easy walking: 30-40 minutes. Full-body flexibility routine: 20-30 minutes. Keep effort low and avoid intense cardio.",
      },
      wednesday: {
        exerciseNames: ["bouldering-session"],
        subplanName: "climbing-warmup",
        comments:
          "Bouldering: 60-90 minutes. Warm up progressively. Prioritize technique, foot placement, body positioning, and controlled movement. Avoid excessive repeated maximal attempts. Finish with gentle forearm, shoulder, lat, and hip mobility. If significant finger, elbow, or shoulder soreness remains, reduce pulling intensity during the next gym session.",
      },
      thursday: {
        exerciseNames: [
          "romanian-deadlift",
          "incline-dumbbell-bench-press",
          "lat-pulldown",
          "bulgarian-split-squat",
          "rear-delt-fly",
          "pallof-press",
        ],
        subplanName: "full-body-dynamic-warmup",
        comments:
          "Full Body B: posterior chain and upper body. Romanian deadlift: 3 x 8-10. Incline dumbbell bench press: 3 x 8-12. Lat pulldown: 3 x 8-12. Bulgarian split squat: 2 x 10 per leg. Rear delt fly: 2 x 12-20. Pallof press: 2 x 12 per side. Use 2-3 RIR initially. Avoid failure on Romanian deadlifts and lat pulldowns. Reduce pulling volume when recovering poorly from bouldering.",
      },
      friday: {
        exerciseNames: ["recovery-walk"],
        subplanName: "full-body-flexibility-routine",
        comments:
          "Recovery and flexibility. Easy walking: 20-40 minutes. Dedicated flexibility training: 25-40 minutes. Prioritize hips, hamstrings, chest, shoulders, thoracic spine, and ankles.",
      },
      saturday: {
        exerciseNames: [
          "leg-press",
          "machine-shoulder-press",
          "seated-cable-row",
          "seated-leg-curl",
          "cable-lateral-raise",
          "dumbbell-hammer-curl",
          "front-plank",
        ],
        subplanName: "full-body-dynamic-warmup",
        comments:
          "Full Body C: full-body hypertrophy. Leg press: 3 x 10-12. Machine shoulder press: 3 x 8-12. Seated cable row: 2 x 10-12. Seated leg curl: 3 x 10-15. Cable lateral raise: 2 x 15-20. Dumbbell hammer curl: 2 x 10-15. Front plank: 2 x 30-45 seconds. Focus on controlled hypertrophy work. Maintain good technique and avoid unnecessary failure. Increase repetitions before load.",
      },
      sunday: {
        exerciseNames: ["recovery-walk"],
        comments:
          "Recovery. Optional recovery walk: 20-40 minutes. Optional gentle mobility. Take full rest when recovery is poor. No mandatory strength training.",
      },
    },
    tips: {
      comments:
        "Run for 8 weeks, then evaluate progress. Gym sessions should typically last 55-75 minutes. Primary goals: build noticeable muscle (shoulders, upper chest, lats, arms, glutes, legs), improve proportions, gradually reduce abdominal fat without aggressive dieting, improve strength through progressive overload, keep weekly bouldering, develop full-body flexibility, and avoid excessive fatigue. Monitor weekly: average body weight from 3-4 morning weigh-ins, waist circumference at the navel, training loads and completed repetitions, RIR, sleep and fatigue, and climbing recovery. Every four weeks: front, side, and back photos under consistent conditions, waist trend, strength progression, subjective muscle development, and overall recovery.",
      diet:
        "Maintenance calories initially. Do not begin an intentional bulk yet. Protein: 130-145 g per day. Fat: 55-70 g per day. Carbohydrates: remaining calories, prioritized around lifting and climbing sessions. Water: approximately 2-3 liters, adjusted for heat, sweat, and activity. Sleep: 7-9 hours. Keep protein consistent. Use 2-3 weeks of body-weight trends to evaluate caloric intake rather than a single scale measurement. Do not aggressively cut calories while recovery is mixed.",
      progressionHandling:
        "Compound movements: approximately 65-80% estimated 1RM at 1-3 RIR. Isolation movements: load appropriate to the prescribed reps at 1-3 RIR. Core: bodyweight or manageable resistance at 2-3 RIR. Bouldering: mostly submaximal, avoid repeated failure. Percentages are approximate; set loads by technique, rep range, and RIR. Use double progression: start with a weight that allows the lower end of the rep range, keep it while adding reps, and when every set reaches the top of the range at the required RIR, increase the weight and return toward the bottom of the range (e.g. incline DB press 3 x 8-12: 16 kg 8/8/8, then 10/9/9, 11/11/10, 12/12/12, then 18 kg 8/8/8). Increments: upper-body compounds about 1-2.5 kg total or the smallest practical increment, lower-body compounds 2.5-5 kg, isolation the smallest available increment. Never increase weight at the expense of controlled technique. Weeks 1-2: establish working loads at 2-3 RIR. Weeks 3-4: progress reps and load, approaching 1-2 RIR when recovery permits. Weeks 5-7: continue progressive overload; do not automatically add sets, only add volume if performance and recovery justify it. Week 8: evaluate fatigue and deload if needed by cutting working sets by about 40-50% and avoiding near-failure training. Deload earlier if recovery deteriorates.",
      importantNotes:
        "This is a hypertrophy-focused recomposition phase, not a bulk. Continue dynamic mobility before gym sessions and do longer static flexibility work afterward or on separate days. Four-week evaluation: (A) waist decreasing, strength improving, recovery good: continue recomposition at about maintenance. (B) Waist stable, strength improving, recovery good: continue hypertrophy and consider a small surplus of 100-200 kcal/day if maximizing muscle gain is now the priority. (C) Waist increasing consistently: reassess calorie intake, activity, and measurement consistency before increasing calories. (D) Strength plateauing and recovery poor: reduce training volume or deload before adding exercises or increasing intensity.",
    },
  },
];
