import type { ExerciseDocument } from "@/lib/schemas/exercise.schema";
import type { TrainingPlanDocument } from "@/lib/schemas/routine.schema";

/**
 * December 2026 block — Athletic Recomposition Phase 2.
 * Source notes: scripts/new-seed-dec.md. Seeded by scripts/seed-dec.ts.
 *
 * Only exercises that do not already exist in gym.fixtures.ts are listed here;
 * every other name referenced by the plan must already be in the DB.
 */
export const decExercises: Omit<ExerciseDocument, "_id">[] = [
  {
    type: "exercise",
    name: "incline-barbell-bench-press",
    description:
      "A compound incline press emphasizing the upper chest, front deltoids and triceps.",
    howTo:
      "Set the bench to approximately 30 degrees. Plant the feet and gently retract the shoulder blades. Grip slightly wider than shoulder width, lower the bar under control to the upper chest just below the collarbones, then press up and slightly back until the bar is stacked over the shoulders.",
  },
  {
    type: "exercise",
    name: "weighted-pull-up",
    description:
      "A vertical pull for the lats, upper back and elbow flexors, loaded with a belt or dumbbell between the feet.",
    howTo:
      "Start from a full dead hang with an overhand grip slightly wider than the shoulders. Depress the shoulder blades, then pull the chest toward the bar by driving the elbows down. Lower under control to full extension. Use bodyweight only until 3 x 8 strict repetitions are comfortable before adding load.",
  },
  {
    type: "exercise",
    name: "seated-dumbbell-shoulder-press",
    description:
      "A vertical pressing exercise for the deltoids and triceps with a supported back.",
    howTo:
      "Sit on a bench set at approximately 80-90 degrees with the back supported. Start with the dumbbells at shoulder height and the forearms vertical. Press overhead without flaring the ribs, then lower under control until the dumbbells return to shoulder height.",
  },
  {
    type: "exercise",
    name: "low-to-high-cable-fly",
    description:
      "A cable isolation exercise that targets the upper (clavicular) chest.",
    howTo:
      "Set the pulleys at the lowest position. Take a staggered stance with a slight bend in the elbows. Sweep the handles upward and inward until they meet around upper-chest to chin height. Pause briefly, then return slowly to a comfortable stretch.",
  },
  {
    type: "exercise",
    name: "hanging-leg-raise",
    description:
      "A hanging core exercise for the lower abdominals and hip flexors; the progression from hanging knee raises.",
    howTo:
      "Hang from a bar with the shoulders engaged. Keeping the legs mostly straight, raise them by curling the pelvis upward until the legs reach at least hip height. Lower slowly without swinging. Bend the knees slightly if needed to keep control.",
  },
  {
    type: "exercise",
    name: "dumbbell-reverse-lunge",
    description:
      "A unilateral leg exercise for the quadriceps and glutes that is easier on the knees than forward lunges.",
    howTo:
      "Hold dumbbells at the sides. Step one foot back and lower until the back knee is just above the floor, keeping the front shin near vertical and the torso tall. Drive through the front foot to return to standing. Complete all repetitions on one side before switching.",
  },
  {
    type: "exercise",
    name: "hack-squat",
    description:
      "A machine squat that loads the quadriceps heavily with high trunk stability.",
    howTo:
      "Place the back flat against the pad with the feet shoulder-width apart in the middle of the platform. Release the safeties, descend under control as deep as you can keep the lower back on the pad, then drive through the whole foot to stand. Use the leg press if no hack squat is available.",
  },
  {
    type: "exercise",
    name: "seated-calf-raise",
    description:
      "A calf isolation exercise performed with bent knees to emphasize the soleus.",
    howTo:
      "Sit with the balls of the feet on the platform and the pad resting on the lower thighs. Lower the heels into a full stretch, pause for one second, then rise as high as possible. Avoid bouncing out of the bottom position.",
  },
];

export const decPlans: Omit<TrainingPlanDocument, "_id">[] = [
  {
    slug: "athletic-recomposition-phase-2",
    title: "Athletic Recomposition - Phase 2",
    summary:
      "An 8-week December-January block that follows Phase 1. Keeps the upper/lower split, weekly bouldering and dedicated flexibility work, while shifting the strength days toward heavier incline pressing and weighted pulling and adding upper-chest, side-delt and quad volume. The goals are still to reduce torso fat, build a stronger V-taper and keep climbing performance, ahead of a later lean bulk.",
    days: {
      monday: {
        exerciseNames: [
          "incline-barbell-bench-press",
          "weighted-pull-up",
          "seated-dumbbell-shoulder-press",
          "chest-supported-row",
          "cable-lateral-raise",
          "cable-face-pull",
          "incline-dumbbell-curl",
          "cable-triceps-pushdown",
          "pallof-press",
          "incline-treadmill-walk",
        ],
        subplanName: "upper-body-dynamic-warmup",
        comments:
          "Upper strength day. Incline barbell bench press: 4 x 4-6 at approximately 80-85% 1RM. Weighted pull-up: 4 x 4-6 with 2 repetitions in reserve (bodyweight until 3 x 8 is comfortable). Seated dumbbell shoulder press: 3 x 6-8. Chest-supported row: 3 x 8. Cable lateral raise: 3 x 12-15. Face pull: 3 x 15. Incline dumbbell curl: 3 x 8-10. Cable triceps pushdown: 3 x 10-12. Pallof press: 3 x 10-12 per side. Finish with 15-20 minutes of incline walking. Rest 2-3 minutes on the first two lifts.",
      },
      tuesday: {
        exerciseNames: [
          "back-squat",
          "romanian-deadlift",
          "dumbbell-reverse-lunge",
          "standing-calf-raise",
          "hanging-leg-raise",
        ],
        subplanName: "lower-body-dynamic-warmup",
        comments:
          "Lower strength day. Back squat: 4 x 4-5 at approximately 82-87% 1RM. Romanian deadlift: 3 x 6-8 at approximately 75-80% 1RM. Dumbbell reverse lunge: 3 x 8 per leg. Standing calf raise: 4 x 10-12 with a 1-second pause at the bottom. Hanging leg raise: 3 x 8-12 (use hanging knee raises if form breaks). Finish with 10-15 minutes of light mobility.",
      },
      wednesday: {
        exerciseNames: ["bouldering-session"],
        subplanName: "climbing-warmup",
        comments:
          "Bouldering day. Climb for approximately 60-90 minutes. Weeks 1-3: technique and volume on moderate problems. Weeks 4-7: include 20-30 minutes of limit-bouldering attempts with full rest between attempts. Week 8: easy technique session only. Finish with the climbing recovery flexibility routine.",
      },
      thursday: {
        exerciseNames: [
          "incline-dumbbell-bench-press",
          "low-to-high-cable-fly",
          "seated-cable-row",
          "lat-pulldown",
          "cable-lateral-raise",
          "rear-delt-fly",
          "dumbbell-hammer-curl",
          "overhead-rope-triceps-extension",
          "ab-wheel",
        ],
        subplanName: "upper-body-dynamic-warmup",
        comments:
          "Upper hypertrophy day. Incline dumbbell press: 4 x 8-12. Low-to-high cable fly: 3 x 12-15. Seated cable row: 3 x 10-12. Lat pulldown: 3 x 10-12 with a neutral or close grip. Cable lateral raise: 5 x 12-20 (side delts are the main priority this phase). Rear delt fly: 3 x 15-20. Hammer curl: 3 x 10-15. Overhead rope triceps extension: 3 x 10-15. Ab wheel: 3 x 8-12. Most sets should finish with approximately 1-2 repetitions in reserve. Keep pulling sets short of failure because you climbed the day before.",
      },
      friday: {
        exerciseNames: [
          "hack-squat",
          "bulgarian-split-squat",
          "hip-thrust",
          "seated-leg-curl",
          "leg-extension",
          "seated-calf-raise",
          "incline-treadmill-walk",
        ],
        subplanName: "lower-body-dynamic-warmup",
        comments:
          "Lower hypertrophy day. Hack squat (or leg press): 4 x 8-12. Bulgarian split squat: 3 x 8-12 per leg. Hip thrust: 4 x 8-12 with a 1-second pause at the top. Seated leg curl: 3 x 10-15. Leg extension: 3 x 12-15. Seated calf raise: 4 x 12-20. Most hypertrophy work should leave 1-2 repetitions in reserve. Finish with 15-20 minutes of incline walking.",
      },
      saturday: {
        exerciseNames: ["zone-2-cardio"],
        subplanName: "maximum-flexibility-routine",
        comments:
          "Aerobic conditioning and dedicated flexibility day. Perform 40-60 minutes of Zone 2 cardio, then complete the full flexibility routine. Increase hold times by approximately 10-15 seconds compared with Phase 1 before forcing deeper positions.",
      },
      sunday: {
        exerciseNames: ["recovery-walk"],
        subplanName: "posture-and-mobility-routine",
        comments:
          "Recovery day. Walk for approximately 30-45 minutes at an easy pace and perform the posture and mobility routine. Make it a full rest day if fatigue is high, especially during the holiday weeks.",
      },
    },
    tips: {
      comments:
        "Run this block for 8 weeks, starting the first Monday of December. Weeks 1-3 build volume, weeks 4-7 increase intensity, and week 8 is a deload. Keep tracking waist measurement, weekly average body weight, photos every 2 weeks, main-lift performance and climbing grade together. The main priorities are upper chest, side delts and lats for the V-taper, plus quads and glutes.",
      diet:
        "Stay at maintenance or approximately 150-250 kcal below maintenance. Keep protein at approximately 140-160 g per day and fat at approximately 55-70 g per day, and use carbohydrates around lifting and climbing sessions. During holiday meals, keep protein high, enjoy the event meals without compensating by fasting, and return to normal intake the next day. Judge progress on 2-3 week trends, not on single days after large meals.",
      progressionHandling:
        "Strength lifts (incline barbell bench, weighted pull-up, back squat): weeks 1-3 at approximately 78-82% 1RM with 2 repetitions in reserve; weeks 4-7 at approximately 82-87% 1RM with 1-2 repetitions in reserve, adding about 2.5 kg upper body or 5 kg lower body when all sets hit the top of the range; week 8 deload at approximately 65-70% 1RM with half the sets. Hypertrophy compounds: double progression at approximately 65-75% 1RM, so add reps until every set reaches the top of the range, then add load. Isolation work: progress reps first and allow 0-1 repetitions in reserve on the final set only. For lifts where a 1RM is impractical, use repetitions in reserve as in Phase 1.",
      importantNotes:
        "Do not test a true 1RM. Weighted pull-ups and limit bouldering both stress the fingers, elbows and shoulders: if either becomes irritated, drop pull-up load to bodyweight before cutting climbing technique work. Do not train compound lifts to failure. If the holidays interrupt a week, run a minimal version on 3 days (Monday, Tuesday and Thursday) rather than skipping the whole week, and repeat that week instead of advancing. Stop any movement that causes sharp pain, numbness or joint instability.",
    },
  },
];
