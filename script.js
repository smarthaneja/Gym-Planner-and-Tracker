// ================================================
// SMART GYM PLANNER — script.js
// Beginner-friendly Vanilla JavaScript
// Features: Login, BMI (ft/in), Preset Plans,
//           Exercise DB with YouTube links,
//           Nutrition/Protein Calculator
// localStorage: plans, BMI, profile, theme, login
// ================================================

// ---- 1. GLOBAL DATA STORE ----
// plans         : array of plan objects { name, exercises: [ {name,sets,reps,difficulty,done} ] }
// activePlanIndex : which plan tab is currently selected (0-based)
var plans = [];
var activePlanIndex = 0;

// Current height unit: 'meters' or 'feetInches'
var heightUnit = "meters";

// ---- 2. MOTIVATION QUOTES ARRAY ----
var quotes = [
  "No pain, no gain.",
  "Consistency is the key to success.",
  "Push yourself, because no one else will.",
  "Small progress is still progress.",
  "Believe you can, and you're halfway there.",
  "Sweat now. Shine later.",
  "Your body can do it. It's your mind you have to convince.",
  "The only bad workout is the one that didn't happen.",
  "Be stronger than your excuses.",
  "Train insane or remain the same.",
  "Results happen over time, not overnight. Work hard, stay consistent.",
  "Don't stop when you're tired. Stop when you're done.",
  "One more rep. Always one more rep.",
  "Fall in love with taking care of yourself.",
];

// ---- 3. PRESET WORKOUT PLANS ----
// Each preset is an array of exercise objects.
// When a preset button is clicked, these get added to the active plan.
var presetPlans = {
  // Push Pull Legs — focuses on push muscles first
  pushPullLegs: [
    {
      name: "Bench Press",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Overhead Press",
      sets: "3",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Tricep Dips",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Pull-Ups",
      sets: "4",
      reps: "8",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Barbell Row",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Bicep Curl",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Squat",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Romanian Deadlift",
      sets: "3",
      reps: "12",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Calf Raise",
      sets: "3",
      reps: "15",
      difficulty: "Beginner",
      done: false,
    },
  ],

  // Upper Lower Split — great for 4-day schedules
  upperLower: [
    {
      name: "Incline Bench Press",
      sets: "4",
      reps: "8",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Lat Pulldown",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Dumbbell Shoulder Press",
      sets: "3",
      reps: "12",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Cable Row",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Leg Press",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Leg Curl",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Walking Lunge",
      sets: "3",
      reps: "12",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Plank",
      sets: "3",
      reps: "60",
      difficulty: "Beginner",
      done: false,
    },
  ],

  // Full Body Beginner — light & well-rounded for newcomers
  fullBodyBeginner: [
    {
      name: "Push-Ups",
      sets: "3",
      reps: "10",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Bodyweight Squat",
      sets: "3",
      reps: "15",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Dumbbell Row",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Glute Bridge",
      sets: "3",
      reps: "15",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Dumbbell Curl",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Tricep Pushdown",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Mountain Climbers",
      sets: "3",
      reps: "30",
      difficulty: "Beginner",
      done: false,
    },
  ],

  // Bro Split — classic bodybuilder-style one-muscle-a-day split
  broSplit: [
    {
      name: "Barbell Bench Press",
      sets: "5",
      reps: "8",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Incline Dumbbell Press",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Cable Fly",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Chest Dips",
      sets: "3",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Deadlift",
      sets: "4",
      reps: "6",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Barbell Row",
      sets: "4",
      reps: "8",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "T-Bar Row",
      sets: "3",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Barbell Curl",
      sets: "4",
      reps: "10",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Skull Crushers",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
  ],

  // Cardio + Core — great for fat loss and endurance
  cardioCore: [
    {
      name: "Treadmill Run",
      sets: "1",
      reps: "20 min",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Jump Rope",
      sets: "3",
      reps: "3 min",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Burpees",
      sets: "4",
      reps: "15",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Plank",
      sets: "3",
      reps: "60 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Bicycle Crunches",
      sets: "3",
      reps: "20",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Russian Twist",
      sets: "3",
      reps: "20",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Leg Raises",
      sets: "3",
      reps: "15",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Mountain Climbers",
      sets: "4",
      reps: "30",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Box Jumps",
      sets: "3",
      reps: "12",
      difficulty: "Advanced",
      done: false,
    },
  ],

  // Home No Equipment — zero gym gear needed, great for home workouts
  homeNoEquipment: [
    {
      name: "Push-Ups",
      sets: "4",
      reps: "15",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Bodyweight Squat",
      sets: "4",
      reps: "20",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Reverse Lunges",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Glute Bridge",
      sets: "3",
      reps: "20",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Tricep Dips (Chair)",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Plank",
      sets: "3",
      reps: "45 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Superman Hold",
      sets: "3",
      reps: "12",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Jumping Jacks",
      sets: "3",
      reps: "30",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Wall Sit",
      sets: "3",
      reps: "45 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Mountain Climbers",
      sets: "3",
      reps: "20",
      difficulty: "Beginner",
      done: false,
    },
  ],

  // Strength & Power — heavy compound lifts for raw strength gains
  strengthPower: [
    {
      name: "Barbell Squat",
      sets: "5",
      reps: "5",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Deadlift",
      sets: "5",
      reps: "5",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Bench Press",
      sets: "5",
      reps: "5",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Overhead Press",
      sets: "4",
      reps: "5",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Barbell Row",
      sets: "4",
      reps: "5",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Romanian Deadlift",
      sets: "3",
      reps: "8",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Weighted Pull-Ups",
      sets: "4",
      reps: "6",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Farmer Walk",
      sets: "3",
      reps: "40m",
      difficulty: "Intermediate",
      done: false,
    },
  ],

  // Fat Burn HIIT — high intensity intervals, minimal rest
  fatBurn: [
    {
      name: "Burpees",
      sets: "5",
      reps: "15",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Jump Squats",
      sets: "4",
      reps: "20",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "High Knees",
      sets: "4",
      reps: "30",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Jumping Lunges",
      sets: "4",
      reps: "16",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Mountain Climbers",
      sets: "4",
      reps: "30",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Jump Rope",
      sets: "4",
      reps: "1 min",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Plank Jacks",
      sets: "3",
      reps: "20",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Bicycle Crunches",
      sets: "3",
      reps: "25",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Box Jumps",
      sets: "3",
      reps: "12",
      difficulty: "Advanced",
      done: false,
    },
  ],

  // Yoga & Flexibility — stretching, mobility and mindful movement
  yogaFlexibility: [
    {
      name: "Cat-Cow Stretch",
      sets: "3",
      reps: "10",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Child's Pose",
      sets: "3",
      reps: "30 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Downward Dog",
      sets: "3",
      reps: "30 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Hip Flexor Stretch",
      sets: "2",
      reps: "45 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Seated Forward Fold",
      sets: "3",
      reps: "30 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Pigeon Pose",
      sets: "2",
      reps: "45 sec",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Spinal Twist",
      sets: "2",
      reps: "30 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Warrior I",
      sets: "3",
      reps: "30 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Warrior II",
      sets: "3",
      reps: "30 sec",
      difficulty: "Beginner",
      done: false,
    },
    {
      name: "Bridge Pose",
      sets: "3",
      reps: "30 sec",
      difficulty: "Beginner",
      done: false,
    },
  ],

  // Athletic Performance — speed, agility, and explosive power for athletes
  athleticSports: [
    {
      name: "Power Clean",
      sets: "4",
      reps: "5",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Box Jumps",
      sets: "4",
      reps: "8",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Sprint Intervals",
      sets: "6",
      reps: "30 sec",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Jump Squats",
      sets: "4",
      reps: "12",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Lateral Bounds",
      sets: "4",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Sled Push",
      sets: "4",
      reps: "20m",
      difficulty: "Advanced",
      done: false,
    },
    {
      name: "Agility Ladder",
      sets: "4",
      reps: "1 min",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Med Ball Slam",
      sets: "3",
      reps: "15",
      difficulty: "Intermediate",
      done: false,
    },
    {
      name: "Single-Leg Deadlift",
      sets: "3",
      reps: "10",
      difficulty: "Intermediate",
      done: false,
    },
  ],
};

// ---- 4. EXERCISE DATABASE ----
// Expanded database of exercises with muscle group and YouTube tutorial links.
// The "Watch" button opens the link using window.open().
var exerciseDatabase = [
  // Chest
  {
    name: "Bench Press",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=SCVCLChPQFY",
  },
  {
    name: "Push-Ups",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=IODxDxX7oi4",
  },
  {
    name: "Cable Fly",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=Iwe6AmxVf7o",
  },
  {
    name: "Incline Bench Press",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=DbFgADa2PL8",
  },
  {
    name: "Chest Dips",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=2z8JmcrW-As",
  },
  {
    name: "Decline Bench Press",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=LfyQTpFPzv4",
  },
  {
    name: "Dumbbell Fly",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=eozdVDA78K0",
  },
  {
    name: "Pec Deck Machine",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=Z57CtFmRMxA",
  },
  {
    name: "Wide Push-Ups",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=IODxDxX7oi4",
  },
  // Back
  {
    name: "Pull-Ups",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=eGo4IYlbE5g",
  },
  {
    name: "Barbell Row",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=G8l_8chR5BE",
  },
  {
    name: "Lat Pulldown",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=CAwf7n6Luuc",
  },
  {
    name: "Deadlift",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=op9kVnSso6Q",
  },
  {
    name: "T-Bar Row",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=j3Igk5nyZE4",
  },
  {
    name: "Seated Cable Row",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=GZbfZ033f74",
  },
  {
    name: "Single Arm Dumbbell Row",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=pYcpY20QaE8",
  },
  {
    name: "Chin-Ups",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=brhRXlOhsAM",
  },
  {
    name: "Back Extension",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=ph3pddpKzzw",
  },
  {
    name: "Face Pull",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=rep-qVOkqgk",
  },
  // Shoulders
  {
    name: "Overhead Press",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=2yjwXTZQDDI",
  },
  {
    name: "Lateral Raise",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=3VcKaXpzqRo",
  },
  {
    name: "Front Raise",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=hRJ6tR5-if0",
  },
  {
    name: "Arnold Press",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=6Z15_WdXmVw",
  },
  {
    name: "Rear Delt Fly",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=EA7u4Q_8HQ0",
  },
  {
    name: "Upright Row",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=Um3AUmCt9wo",
  },
  {
    name: "Cable Lateral Raise",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=PPDMoksN6dA",
  },
  // Arms — Biceps
  {
    name: "Bicep Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
  },
  {
    name: "Hammer Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=zC3nLlEvin4",
  },
  {
    name: "Concentration Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=Jvj2wV0vOYU",
  },
  {
    name: "Barbell Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=kwG2ipFRgfo",
  },
  {
    name: "Preacher Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=fIWP-FRFNU0",
  },
  {
    name: "Cable Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=NFzTWp2qpiE",
  },
  {
    name: "Incline Dumbbell Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=soxrZlIl35U",
  },
  // Arms — Triceps
  {
    name: "Tricep Dips",
    muscle: "Triceps",
    video: "https://www.youtube.com/watch?v=6kALZikXxLc",
  },
  {
    name: "Skull Crushers",
    muscle: "Triceps",
    video: "https://www.youtube.com/watch?v=d_KZxkY_0cM",
  },
  {
    name: "Tricep Pushdown",
    muscle: "Triceps",
    video: "https://www.youtube.com/watch?v=2-LAMcpzODU",
  },
  {
    name: "Overhead Tricep Ext",
    muscle: "Triceps",
    video: "https://www.youtube.com/watch?v=YbX7Wd8jQ-Q",
  },
  {
    name: "Close-Grip Bench",
    muscle: "Triceps",
    video: "https://www.youtube.com/watch?v=nEF0bv2FW94",
  },
  {
    name: "Diamond Push-Ups",
    muscle: "Triceps",
    video: "https://www.youtube.com/watch?v=J0DnG1_S92I",
  },
  // Legs
  {
    name: "Squat",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=ultWZbUMPL8",
  },
  {
    name: "Leg Press",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=IZxyjW7MPJQ",
  },
  {
    name: "Romanian Deadlift",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=JCXUYuzwNrM",
  },
  {
    name: "Leg Curl",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=1Tq3QdYUuHs",
  },
  {
    name: "Walking Lunge",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=L8fvypPrzzs",
  },
  {
    name: "Calf Raise",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=-M4-G8p1fCI",
  },
  {
    name: "Front Squat",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=m4ytaCJZpl0",
  },
  {
    name: "Bulgarian Split Squat",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=2C-uNgKwPLE",
  },
  {
    name: "Hack Squat",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=EdtPhMPLzpU",
  },
  {
    name: "Sumo Squat",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=9-zjLnmPKn8",
  },
  {
    name: "Leg Extension",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=YyvSfVjQeL0",
  },
  {
    name: "Glute Bridge",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=OUgsJ8-Vi0E",
  },
  // Core
  {
    name: "Plank",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=ASdvN_XEl_c",
  },
  {
    name: "Crunches",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=Xyd_fa5zoEU",
  },
  {
    name: "Russian Twist",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=wkD8rjkodUI",
  },
  {
    name: "Leg Raises",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=JB2oyawG9KI",
  },
  {
    name: "Bicycle Crunches",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=9FGilxCbdz8",
  },
  {
    name: "Dead Bug",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=4XLEnwUr1d8",
  },
  {
    name: "Ab Wheel Rollout",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=AHgQaSMLfgg",
  },
  {
    name: "Side Plank",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=K2iECtPPbTQ",
  },
  {
    name: "Flutter Kicks",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=ANVdMDaYRts",
  },
  {
    name: "V-Ups",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=7UGpnkBCDiw",
  },
  {
    name: "Hanging Knee Raises",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=Pr1ieGZ5atk",
  },
  // Cardio
  {
    name: "Burpees",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=818khX5JLPY",
  },
  {
    name: "Jump Rope",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=u3zgHI8QnqE",
  },
  {
    name: "Mountain Climbers",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=nmwgirgXLYM",
  },
  {
    name: "Box Jumps",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=52r_Ul5k03g",
  },
  {
    name: "High Knees",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=8opcQdC-V-U",
  },
  {
    name: "Jumping Jacks",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=iSSAk4XCsRA",
  },
  {
    name: "Jump Squats",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=A-cFYWvaHr0",
  },
  {
    name: "Treadmill Run",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=pHRbHPaCKuQ",
  },
  {
    name: "Rowing Machine",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=H0r_5oEFgfg",
  },
  {
    name: "Jumping Lunges",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=5MaHCQfSBQA",
  },
  {
    name: "Skater Jumps",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=oWMEHEPmhGM",
  },
  // Additional exercises from preset plans
  // Shoulders
  {
    name: "Dumbbell Shoulder Press",
    muscle: "Shoulders",
    video: "https://www.youtube.com/watch?v=qEwKCR5JCog",
  },
  // Back
  {
    name: "Cable Row",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=GZbfZ033f74",
  },
  {
    name: "Dumbbell Row",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=pYcpY20QaE8",
  },
  {
    name: "Weighted Pull-Ups",
    muscle: "Back",
    video: "https://www.youtube.com/watch?v=c9PkHKKkBJo",
  },
  // Chest
  {
    name: "Barbell Bench Press",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=SCVCLChPQFY",
  },
  {
    name: "Incline Dumbbell Press",
    muscle: "Chest",
    video: "https://www.youtube.com/watch?v=8iPEnn-ltC8",
  },
  // Biceps
  {
    name: "Dumbbell Curl",
    muscle: "Biceps",
    video: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
  },
  // Legs
  {
    name: "Bodyweight Squat",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=aclHkVaku9U",
  },
  {
    name: "Barbell Squat",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=ultWZbUMPL8",
  },
  {
    name: "Reverse Lunges",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=xrjMEqtzoEQ",
  },
  {
    name: "Single-Leg Deadlift",
    muscle: "Legs",
    video: "https://www.youtube.com/watch?v=y82HFoUIBSI",
  },
  // Triceps
  {
    name: "Tricep Dips (Chair)",
    muscle: "Triceps",
    video: "https://www.youtube.com/watch?v=6kALZikXxLc",
  },
  // Core
  {
    name: "Plank Jacks",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=A_AlbXzABZ4",
  },
  {
    name: "Superman Hold",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=z6PJMT2y8GQ",
  },
  {
    name: "Wall Sit",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=-cdph8hv0O0",
  },
  {
    name: "Farmer Walk",
    muscle: "Core",
    video: "https://www.youtube.com/watch?v=Fkzk_RqlYig",
  },
  // Cardio / Athletic
  {
    name: "Power Clean",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=op9kVnSso6Q",
  },
  {
    name: "Sprint Intervals",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=QNKXNdLhMKg",
  },
  {
    name: "Lateral Bounds",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=G0LKnJ6gAP0",
  },
  {
    name: "Sled Push",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=TCMHKFRcMoI",
  },
  {
    name: "Agility Ladder",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=YPh8rKZxCz0",
  },
  {
    name: "Med Ball Slam",
    muscle: "Cardio",
    video: "https://www.youtube.com/watch?v=SsVuxBjT2_s",
  },
  // Flexibility / Yoga
  {
    name: "Cat-Cow Stretch",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=kqnua4rHVVA",
  },
  {
    name: "Child's Pose",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=eqVMAPM00DM",
  },
  {
    name: "Downward Dog",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=EC7RGJ975iM",
  },
  {
    name: "Hip Flexor Stretch",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=YqF8GCmMEKs",
  },
  {
    name: "Seated Forward Fold",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=Ixtu6FBgLFE",
  },
  {
    name: "Pigeon Pose",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=nh2SZgSmjV0",
  },
  {
    name: "Spinal Twist",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=HLST7OdEXRM",
  },
  {
    name: "Warrior I",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=TM2j-I_UBcY",
  },
  {
    name: "Warrior II",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=Mn6RSIRCV3w",
  },
  {
    name: "Bridge Pose",
    muscle: "Flexibility",
    video: "https://www.youtube.com/watch?v=OPkFpnDMYMQ",
  },
];

// ================================================
// LOGIN SYSTEM
// Very simple — just checks that both fields are filled.
// No real backend or password checking needed.
// ================================================

// handleLogin() — called when user clicks "Enter Dashboard"
function handleLogin() {
  var username = document.getElementById("loginUsername").value.trim();
  var password = document.getElementById("loginPassword").value.trim();
  var errorEl = document.getElementById("loginError");

  // Both fields must be filled
  if (!username || !password) {
    errorEl.classList.remove("hidden");
    return;
  }

  // Hide error if it was showing
  errorEl.classList.add("hidden");

  // Save username to localStorage so it persists after refresh
  localStorage.setItem("gymUsername", username);

  // Show the main app, hide the login screen
  showApp(username);
}

// handleLogout() — clears login data and brings back the login screen
function handleLogout() {
  localStorage.removeItem("gymUsername");
  document.getElementById("loginScreen").style.display = "flex";
  document.getElementById("appWrapper").classList.add("hidden");
  // Clear the login fields for next use
  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
}

// showApp() — reveals the app and sets the welcome message
function showApp(username) {
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("appWrapper").classList.remove("hidden");
  // Display "Welcome, [Username] " in the header
  document.getElementById("welcomeMsg").textContent = "Welcome, " + username;
  // Also show username in the Profile section banner
  displayUsernameInProfile(username);

  // Auto-fill Full Name in profile if it's empty
  // We load the saved profile first to check if a name already exists
  var savedProfile = localStorage.getItem("gymProfile");
  var nameInput = document.getElementById("profileName");
  if (nameInput) {
    if (savedProfile) {
      // Profile exists — only update the Full Name field, keep age/gender/goal as saved
      var profileObj = JSON.parse(savedProfile);
      profileObj.name = username;
      nameInput.value = username;
      localStorage.setItem("gymProfile", JSON.stringify(profileObj));
      renderProfileDisplay(profileObj);
    } else {
      // No profile saved yet — just pre-fill the name input field
      nameInput.value = username;
    }
  }
}

// displayUsernameInProfile() — shows "Welcome, [Username]" in the profile card
function displayUsernameInProfile(username) {
  var banner = document.getElementById("profileUsernameWelcome");
  if (banner && username) {
    banner.textContent = "Welcome, " + username;
    banner.classList.remove("hidden");
  }
}

// checkLoginOnLoad() — called on page load to auto-login if already logged in
function checkLoginOnLoad() {
  var savedUser = localStorage.getItem("gymUsername");
  if (savedUser) {
    // User was already logged in — skip login screen
    showApp(savedUser);
  }
  // If not logged in, the login screen is already visible by default
}

// Allow pressing Enter on the password field to submit login
document.addEventListener("keydown", function (event) {
  if (event.key !== "Enter") return;
  var id = document.activeElement.id;
  if (id === "loginUsername" || id === "loginPassword") {
    handleLogin();
    return;
  }
  // Exercise form shortcuts
  if (id === "exerciseName" || id === "sets" || id === "reps") {
    addExercise();
  }
  if (id === "heightFeet" || id === "heightInches" || id === "healthWeight") {
    calculateHealth();
  }
  if (id === "profileName" || id === "profileAge") {
    saveProfile();
  }
});

// ================================================
// DISPLAY TODAY'S DATE
// ================================================
function showTodayDate() {
  var today = new Date();
  var options = { day: "numeric", month: "long", year: "numeric" };
  document.getElementById("todayDate").textContent = today.toLocaleDateString(
    "en-GB",
    options,
  );
}

// ================================================
// MASTER LOAD — runs once on page load
// Restores: theme, plans, profile, BMI, login
// ================================================
function loadFromStorage() {
  // --- Restore theme ---
  var theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("modeIcon").textContent = "☀️";
    document.getElementById("modeLabel").textContent = "Light Mode";
  }

  // --- Restore plans (multi-plan format) ---
  var savedPlans = localStorage.getItem("gymPlans");
  if (savedPlans) {
    plans = JSON.parse(savedPlans);
  } else {
    // Check for old single-array format and migrate it
    var oldData = localStorage.getItem("gymWorkouts");
    if (oldData) {
      plans = [{ name: "Workout 1", exercises: JSON.parse(oldData) }];
    } else {
      plans = [{ name: "Workout 1", exercises: [] }];
    }
    savePlansToStorage();
  }

  activePlanIndex = 0;
  renderPlanTabs();
  renderTable();

  // --- Restore profile ---
  loadProfile();

  // --- Restore BMI ---
  loadBMI();

  // --- Check login status ---
  checkLoginOnLoad();

  // --- Render the exercise database ---
  renderExerciseDatabase("all");
}

// ================================================
// PLANS — Save, Render, Navigate
// ================================================

function savePlansToStorage() {
  localStorage.setItem("gymPlans", JSON.stringify(plans));
}

function getActivePlan() {
  return plans[activePlanIndex];
}

function getActiveExercises() {
  return plans[activePlanIndex].exercises;
}

// ================================================
// PRESET WORKOUT PLANS
// ================================================

// loadPreset() — adds a predefined list of exercises to the active plan
// Called when user clicks a preset button (Push Pull Legs, etc.)
function loadPreset(presetKey) {
  // Get the preset exercise list from our presetPlans object
  var preset = presetPlans[presetKey];

  if (!preset) {
    showToast("⚠️ Preset not found!");
    return;
  }

  // Confirm before overwriting if there are already exercises
  if (getActiveExercises().length > 0) {
    var ok = confirm(
      "Load preset? This will ADD these exercises to your current plan.",
    );
    if (!ok) return;
  }

  // Add a fresh copy of each preset exercise to the active plan
  // We use a copy (spread) so the original preset isn't modified
  for (var i = 0; i < preset.length; i++) {
    getActiveExercises().push({
      name: preset[i].name,
      sets: preset[i].sets,
      reps: preset[i].reps,
      difficulty: preset[i].difficulty,
      done: false, // always start unchecked
    });
  }

  savePlansToStorage();
  renderPlanTabs();
  renderTable();
  showToast("💪 Preset loaded into " + getActivePlan().name + "!");
}

// ================================================
// PLAN TABS — Create, Switch, Delete, Rename
// ================================================

function createNewPlan() {
  var newName = "Workout " + (plans.length + 1);
  plans.push({ name: newName, exercises: [] });
  activePlanIndex = plans.length - 1;
  savePlansToStorage();
  renderPlanTabs();
  renderTable();
  showToast("📋 " + newName + " created!");
}

function switchToPlan(index) {
  activePlanIndex = index;
  renderPlanTabs();
  renderTable();
}

function deletePlan(index, event) {
  event.stopPropagation();
  if (plans.length === 1) {
    showToast("⚠️ You need at least one plan!");
    return;
  }
  var planName = plans[index].name;
  var confirmed = confirm(
    'Delete "' + planName + '"? All its exercises will be lost.',
  );
  if (!confirmed) return;
  plans.splice(index, 1);
  if (activePlanIndex >= plans.length) activePlanIndex = plans.length - 1;
  savePlansToStorage();
  renderPlanTabs();
  renderTable();
  showToast('🗑 "' + planName + '" deleted.');
}

function renamePlan(index, event) {
  event.stopPropagation();
  var tab = document.querySelectorAll(".plan-tab")[index];
  var nameSpan = tab.querySelector(".tab-name-span");
  var currentName = plans[index].name;

  var input = document.createElement("input");
  input.type = "text";
  input.value = currentName;
  input.className = "tab-name-input";
  input.maxLength = 20;
  nameSpan.replaceWith(input);
  input.focus();
  input.select();

  function saveName() {
    var newName = input.value.trim() || currentName;
    plans[index].name = newName;
    savePlansToStorage();
    renderPlanTabs();
  }

  input.addEventListener("blur", saveName);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") input.blur();
    if (e.key === "Escape") {
      input.value = currentName;
      input.blur();
    }
  });
}

// renderPlanTabs() — builds the row of tab buttons from the plans array
function renderPlanTabs() {
  var container = document.getElementById("planTabs");
  container.innerHTML = "";

  for (var i = 0; i < plans.length; i++) {
    var plan = plans[i];
    var isActive = i === activePlanIndex;
    var activeClass = isActive ? " active" : "";
    var exCount = plan.exercises.length;

    var tab = document.createElement("button");
    tab.className = "plan-tab" + activeClass;

    // Capture index in closure so onclick uses the right value
    tab.onclick = (function (idx) {
      return function () {
        switchToPlan(idx);
      };
    })(i);

    tab.innerHTML =
      '<span class="tab-name-span" ondblclick="renamePlan(' +
      i +
      ', event)">' +
      escapeHtml(plan.name) +
      "</span>" +
      '<span class="tab-count">' +
      exCount +
      "</span>" +
      '<button class="tab-delete" onclick="deletePlan(' +
      i +
      ', event)" title="Delete this plan">✕</button>';

    container.appendChild(tab);
  }
}

// ================================================
// EXERCISES — Add, Delete, Clear (per active plan)
// ================================================

function addExercise() {
  var name = document.getElementById("exerciseName").value.trim();
  var sets = document.getElementById("sets").value.trim();
  var reps = document.getElementById("reps").value.trim();
  var difficulty = document.getElementById("difficulty").value;

  if (!name || !sets || !reps) {
    highlightError(["exerciseName", "sets", "reps"]);
    return;
  }

  getActiveExercises().push({
    name: name,
    sets: sets,
    reps: reps,
    difficulty: difficulty,
    done: false,
  });
  savePlansToStorage();
  renderPlanTabs();
  renderTable();
  flashNewRow();
  showToast("✅ Exercise added to " + getActivePlan().name + "!");
  clearWorkoutForm();
}

function deleteExercise(index) {
  getActiveExercises().splice(index, 1);
  savePlansToStorage();
  renderPlanTabs();
  renderTable();
}

function clearAll() {
  var exercises = getActiveExercises();
  if (exercises.length === 0) return;
  var confirmed = confirm(
    'Clear all exercises from "' +
      getActivePlan().name +
      '"? This cannot be undone.',
  );
  if (!confirmed) return;
  getActivePlan().exercises = [];
  savePlansToStorage();
  renderPlanTabs();
  renderTable();
}

// renderTable() — draws exercise rows for the active plan
function renderTable() {
  var tbody = document.getElementById("workoutBody");
  var table = document.getElementById("workoutTable");
  var emptyState = document.getElementById("emptyState");
  var exercises = getActiveExercises();

  tbody.innerHTML = "";

  if (exercises.length === 0) {
    table.classList.add("hidden");
    emptyState.style.display = "flex";
  } else {
    emptyState.style.display = "none";
    table.classList.remove("hidden");

    for (var i = 0; i < exercises.length; i++) {
      var ex = exercises[i];
      var checkedAttr = ex.done ? "checked" : "";
      var doneClass = ex.done ? "row-done" : "";

      var row = document.createElement("tr");
      row.className = doneClass;
      row.innerHTML =
        '<td class="check-cell"><input type="checkbox" class="done-checkbox" ' +
        checkedAttr +
        ' onchange="toggleDone(' +
        i +
        ', this)"/></td>' +
        "<td>" +
        (i + 1) +
        "</td>" +
        "<td><strong>" +
        escapeHtml(ex.name) +
        "</strong></td>" +
        "<td>" +
        ex.sets +
        "</td>" +
        "<td>" +
        ex.reps +
        "</td>" +
        '<td><span class="diff-badge ' +
        ex.difficulty +
        '">' +
        getDiffEmoji(ex.difficulty) +
        " " +
        ex.difficulty +
        "</span></td>" +
        '<td><button class="btn-delete" onclick="deleteExercise(' +
        i +
        ')">✕ Remove</button></td>';

      tbody.appendChild(row);
    }
  }

  updateCounter();
  // Update the progress bar whenever the table is redrawn
  updateProgressBar();
}

// updateCounter() — updates the dashboard "Exercises Planned" card
function updateCounter() {
  var total = 0;
  for (var p = 0; p < plans.length; p++) {
    total += plans[p].exercises.length;
  }
  document.getElementById("exerciseCount").textContent = total;
  var percent = Math.min((total / 10) * 100, 100);
  document.getElementById("miniBar").style.width = percent + "%";
}

// ================================================
// PROGRESS BAR — Feature 2
// Shows how many exercises in the active plan are done
// Called whenever exercises are added, deleted, or checked
// ================================================
function updateProgressBar() {
  var exercises = getActiveExercises();
  var total = exercises.length;
  var progressSection = document.getElementById("progressSection");

  // Hide the progress bar entirely when there are no exercises
  if (total === 0) {
    progressSection.classList.add("hidden");
    return;
  }

  // Show the progress bar section
  progressSection.classList.remove("hidden");

  // Count how many exercises have been marked done
  var completed = 0;
  for (var i = 0; i < exercises.length; i++) {
    if (exercises[i].done) {
      completed++;
    }
  }

  // Calculate the percentage (rounded to nearest whole number)
  var percent = Math.round((completed / total) * 100);

  // Update the "X / Y done" counter text
  document.getElementById("progressText").textContent =
    completed + " / " + total + " done";

  // Update the percentage label below the bar
  var percentEl = document.getElementById("progressPercent");
  percentEl.textContent = percent + "% Complete";

  // Update the green bar width
  var barEl = document.getElementById("progressBar");
  barEl.style.width = percent + "%";

  // Special "all done" style — switches bar to orange to celebrate!
  if (percent === 100) {
    barEl.classList.add("all-done");
    percentEl.classList.add("all-done");
    percentEl.textContent = "🎉 100% — Workout Complete!";
  } else {
    barEl.classList.remove("all-done");
    percentEl.classList.remove("all-done");
  }
}

function clearWorkoutForm() {
  document.getElementById("exerciseName").value = "";
  document.getElementById("sets").value = "";
  document.getElementById("reps").value = "";
  document.getElementById("difficulty").value = "Intermediate";
  document.getElementById("exerciseName").focus();
}

function flashNewRow() {
  var rows = document.getElementById("workoutBody").querySelectorAll("tr");
  if (rows.length === 0) return;
  var lastRow = rows[rows.length - 1];
  lastRow.classList.add("row-new");
  setTimeout(function () {
    lastRow.classList.remove("row-new");
  }, 1800);
}

// ================================================
// PROFILE — Save, Load, Display, Edit
// ================================================

function saveProfile() {
  var name = document.getElementById("profileName").value.trim();
  var age = document.getElementById("profileAge").value.trim();
  var gender = document.getElementById("profileGender").value;
  var goal = document.getElementById("profileGoal").value;

  if (!name) {
    highlightError(["profileName"]);
    return;
  }

  var profile = { name: name, age: age, gender: gender, goal: goal };
  localStorage.setItem("gymProfile", JSON.stringify(profile));
  showSavedBadge();
  renderProfileDisplay(profile);
  showToast("👤 Profile Saved!");
}

function loadProfile() {
  var saved = localStorage.getItem("gymProfile");
  if (!saved) return;
  var profile = JSON.parse(saved);
  document.getElementById("profileName").value = profile.name || "";
  document.getElementById("profileAge").value = profile.age || "";
  document.getElementById("profileGender").value = profile.gender || "";
  document.getElementById("profileGoal").value = profile.goal || "";
  renderProfileDisplay(profile);
}

function renderProfileDisplay(profile) {
  document.getElementById("profileAvatar").textContent = profile.name
    ? profile.name.charAt(0).toUpperCase()
    : "?";
  document.getElementById("profileDisplayName").textContent = profile.name;
  document.getElementById("profileDisplayAge").textContent = profile.age
    ? profile.age + " yrs"
    : "";
  document.getElementById("profileDisplayGender").textContent =
    profile.gender || "";
  document.getElementById("profileDisplayGoal").textContent =
    profile.goal || "";

  ["profileDisplayAge", "profileDisplayGender", "profileDisplayGoal"].forEach(
    function (id) {
      var el = document.getElementById(id);
      el.style.display = el.textContent.trim() ? "" : "none";
    },
  );

  document.querySelector(".profile-form").classList.add("hidden");
  document.getElementById("profileDisplay").classList.remove("hidden");
  document.getElementById("profileSavedBadge").classList.remove("hidden");
}

function editProfile() {
  document.querySelector(".profile-form").classList.remove("hidden");
  document.getElementById("profileDisplay").classList.add("hidden");
}

function showSavedBadge() {
  var badge = document.getElementById("profileSavedBadge");
  badge.classList.remove("hidden");
  badge.style.opacity = "1";
  setTimeout(function () {
    badge.style.opacity = "0";
  }, 3000);
}

// ================================================
// HEALTH CALCULATOR — Combined BMI + Protein
// One weight input, height in feet & inches only
// ================================================

function calculateHealth() {
  // Read height in feet & inches
  var feet = parseFloat(document.getElementById("heightFeet").value) || 0;
  var inches = parseFloat(document.getElementById("heightInches").value) || 0;
  var weight = parseFloat(document.getElementById("healthWeight").value);

  // Validate height
  if (feet <= 0 && inches <= 0) {
    showBMIError("Please enter your height in feet and/or inches.");
    return;
  }

  // Validate weight
  if (!weight || weight <= 0) {
    highlightError(["healthWeight"]);
    showToast("⚠️ Please enter a valid weight!");
    return;
  }

  // Convert feet + inches → meters for BMI formula
  // Formula: total inches * 0.0254 = meters
  var heightInMeters = (feet * 12 + inches) * 0.0254;

  // --- BMI Calculation ---
  // Formula: weight (kg) ÷ height² (m²)
  var bmi = weight / (heightInMeters * heightInMeters);
  var rounded = bmi.toFixed(1);
  var category = "",
    color = "",
    scaleClass = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "#3a7bd5";
    scaleClass = "under";
  } else if (bmi < 25) {
    category = "Normal Weight ✓";
    color = "#3ec46d";
    scaleClass = "normal";
  } else if (bmi < 30) {
    category = "Overweight";
    color = "#f0a500";
    scaleClass = "over";
  } else {
    category = "Obese";
    color = "#e84b3a";
    scaleClass = "obese";
  }

  applyBMIDisplay(rounded, category, color, scaleClass);

  // --- Protein Calculation ---
  // Formula: weight × activity multiplier
  var activity = parseFloat(document.getElementById("activityLevel").value);
  var protein = Math.round(weight * activity);

  // Show the protein result panel
  var proteinPanel = document.getElementById("healthProteinResult");
  proteinPanel.classList.remove("hidden");

  document.getElementById("proteinNum").textContent = protein;
  document.getElementById("nutritionDetail").textContent =
    "For a " +
    weight +
    " kg person at your activity level, aim for approximately " +
    protein +
    "g of protein per day to support muscle and recovery.";

  var proteinRing = document.getElementById("proteinRing");
  proteinRing.style.borderColor = "#7c5cbf";
  proteinRing.style.boxShadow = "0 0 24px rgba(124, 92, 191, 0.3)";

  // Save everything to localStorage
  var healthData = {
    feet: feet,
    inches: inches,
    weight: weight,
    result: rounded,
    category: category,
    color: color,
    scaleClass: scaleClass,
    protein: protein,
  };
  localStorage.setItem("gymBMI", JSON.stringify(healthData));
  document.getElementById("bmiSavedNote").classList.add("hidden");

  showToast("💪 BMI: " + rounded + " | Protein: " + protein + "g/day");
}

// resetHealth() — clears all health calculator inputs and results
function resetHealth() {
  document.getElementById("heightFeet").value = "";
  document.getElementById("heightInches").value = "";
  document.getElementById("healthWeight").value = "";

  var numEl = document.getElementById("bmiNum");
  numEl.textContent = "?";
  numEl.style.color = "";

  var ring = document.getElementById("bmiRing");
  ring.style.borderColor = "";
  ring.style.boxShadow = "";

  var catEl = document.getElementById("bmiCategory");
  catEl.textContent = "Enter your stats";
  catEl.style.color = "";

  var badge = document.getElementById("bmiStatusBadge");
  badge.textContent = "—";
  badge.style.background = "";
  badge.style.color = "";
  badge.style.borderColor = "";

  document.querySelectorAll(".scale-seg").forEach(function (seg) {
    seg.classList.remove("active");
  });

  document.getElementById("healthProteinResult").classList.add("hidden");
  document.getElementById("bmiSavedNote").classList.add("hidden");
  localStorage.removeItem("gymBMI");
}

// showBMIError() — resets the ring and shows an error message in the category field
function showBMIError(msg) {
  document.getElementById("bmiNum").textContent = "?";
  document.getElementById("bmiCategory").textContent =
    msg || "Please enter valid values";
  document.getElementById("bmiStatusBadge").textContent = "—";
}

// loadBMI() — restores saved health data from localStorage on page load
function loadBMI() {
  var saved = localStorage.getItem("gymBMI");
  if (!saved) return;
  var data = JSON.parse(saved);

  // Restore height inputs (feet & inches format)
  if (data.feet !== undefined) {
    document.getElementById("heightFeet").value = data.feet || "";
    document.getElementById("heightInches").value = data.inches || "";
  }

  // Restore shared weight field
  if (data.weight) {
    document.getElementById("healthWeight").value = data.weight;
  }

  // Restore BMI ring display
  if (data.result) {
    applyBMIDisplay(data.result, data.category, data.color, data.scaleClass);
    document.getElementById("bmiSavedNote").classList.remove("hidden");
  }

  // Restore protein result
  if (data.protein) {
    document.getElementById("proteinNum").textContent = data.protein;
    document.getElementById("nutritionDetail").textContent =
      "For a " +
      data.weight +
      " kg person, approximately " +
      data.protein +
      "g of protein per day.";
    var proteinRing = document.getElementById("proteinRing");
    proteinRing.style.borderColor = "#7c5cbf";
    proteinRing.style.boxShadow = "0 0 24px rgba(124, 92, 191, 0.3)";
    document.getElementById("healthProteinResult").classList.remove("hidden");
  }
}

// applyBMIDisplay() — shared helper, updates all BMI visual elements
function applyBMIDisplay(rounded, category, color, scaleClass) {
  var numEl = document.getElementById("bmiNum");
  numEl.textContent = rounded;
  numEl.style.color = color;

  var ring = document.getElementById("bmiRing");
  ring.style.borderColor = color;
  ring.style.boxShadow = "0 0 30px " + color + "33";

  var catEl = document.getElementById("bmiCategory");
  catEl.textContent = category;
  catEl.style.color = color;

  var badge = document.getElementById("bmiStatusBadge");
  badge.textContent = rounded + " — " + category.replace(" ✓", "");
  badge.style.background = color + "22";
  badge.style.color = color;
  badge.style.borderColor = color + "44";

  document.querySelectorAll(".scale-seg").forEach(function (seg) {
    seg.classList.remove("active");
  });
  var activeScaleSeg = document.querySelector(".scale-seg." + scaleClass);
  if (activeScaleSeg) {
    activeScaleSeg.classList.add("active");
  }
}

// ================================================
// EXERCISE DATABASE — Render, Filter, Search
// ================================================

// renderExerciseDatabase() — builds the grid of exercise cards
// muscleFilter: muscle group string or 'all'
// searchTerm:   text typed in the search bar (optional)
function renderExerciseDatabase(muscleFilter, searchTerm) {
  var grid = document.getElementById("exerciseDbGrid");
  grid.innerHTML = ""; // clear old cards

  // Normalise search term: trim and lowercase for comparison
  var term = (searchTerm || "").trim().toLowerCase();

  // Loop through the database and build a card for each matching exercise
  for (var i = 0; i < exerciseDatabase.length; i++) {
    var ex = exerciseDatabase[i];

    // Filter by muscle group
    if (muscleFilter !== "all" && ex.muscle !== muscleFilter) {
      continue;
    }

    // Filter by search term — checks exercise name (case-insensitive)
    if (term && ex.name.toLowerCase().indexOf(term) === -1) {
      continue;
    }

    // Build the exercise card div
    var card = document.createElement("div");
    card.className = "ex-db-card";

    // Store the video URL so the Watch button can open it
    var videoUrl = ex.video;

    card.innerHTML =
      '<div class="ex-db-name">' +
      escapeHtml(ex.name) +
      "</div>" +
      '<div class="ex-db-muscle">' +
      ex.muscle +
      "</div>";

    // Create the "Watch" button
    // window.open() opens the YouTube link in a new browser tab
    var watchBtn = document.createElement("button");
    watchBtn.className = "btn-watch";
    watchBtn.textContent = "▶ Watch";
    watchBtn.onclick = (function (url) {
      return function () {
        window.open(url, "_blank");
      };
    })(videoUrl);

    card.appendChild(watchBtn);
    grid.appendChild(card);
  }

  // Show a message if no results match
  if (grid.innerHTML === "") {
    grid.innerHTML =
      '<p style="color: var(--text-muted); font-size: 0.88rem; padding: 20px; grid-column: 1/-1;">No exercises found. Try a different search or filter.</p>';
  }
}

// filterExercises() — called when the muscle group dropdown OR search input changes
function filterExercises() {
  var selected = document.getElementById("muscleFilter").value;
  var searchTerm = document.getElementById("exerciseSearch")
    ? document.getElementById("exerciseSearch").value
    : "";
  renderExerciseDatabase(selected, searchTerm);
}

// ================================================
// DARK MODE TOGGLE
// ================================================
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  var isDark = document.body.classList.contains("dark-mode");
  document.getElementById("modeIcon").textContent = isDark ? "☀️" : "🌙";
  document.getElementById("modeLabel").textContent = isDark
    ? "Light Mode"
    : "Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// ================================================
// RANDOM MOTIVATION GENERATOR
// ================================================
function getMotivation() {
  var randomIndex = Math.floor(Math.random() * quotes.length);
  var quoteEl = document.getElementById("quoteText");

  // Fade out, swap text, fade back in
  quoteEl.style.opacity = "0";
  quoteEl.style.transform = "translateY(8px)";

  setTimeout(function () {
    quoteEl.textContent = quotes[randomIndex];
    quoteEl.style.opacity = "1";
    quoteEl.style.transform = "translateY(0)";
  }, 220);
}

// ================================================
// TOAST NOTIFICATION
// ================================================
function showToast(message) {
  var toast = document.getElementById("toast");
  toast.textContent = message || "✅ Done!";
  toast.classList.remove("hidden");
  setTimeout(function () {
    toast.classList.add("hidden");
  }, 2200);
}

// ================================================
// TOGGLE WORKOUT DONE — checkbox handler
// ================================================
function toggleDone(index, checkbox) {
  getActiveExercises()[index].done = checkbox.checked;
  savePlansToStorage();
  var row = checkbox.closest("tr");
  if (checkbox.checked) {
    row.classList.add("row-done");
  } else {
    row.classList.remove("row-done");
  }
  // Update progress bar live whenever a checkbox changes
  updateProgressBar();
}

// ================================================
// VALIDATION — highlight empty/invalid fields
// ================================================
function highlightError(fieldIds) {
  fieldIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (!el || el.value.trim()) return;
    el.style.borderColor = "#e84b3a";
    el.style.boxShadow = "0 0 0 3px rgba(232,75,58,0.15)";
    setTimeout(function () {
      el.style.borderColor = "";
      el.style.boxShadow = "";
    }, 1400);
  });
}

// ================================================
// HELPERS
// ================================================
function getDiffEmoji(level) {
  if (level === "Beginner") return "🟢";
  if (level === "Intermediate") return "🟡";
  if (level === "Advanced") return "🔴";
  return "";
}

// escapeHtml() — prevent XSS by converting special chars to HTML entities
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ================================================
// NAVIGATION — active link + mobile toggle
// ================================================
function setActiveNav(clickedLink) {
  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.classList.remove("active");
  });
  clickedLink.classList.add("active");
  closeMobileNav();
}

function toggleMobileNav() {
  document.getElementById("navLinks").classList.toggle("open");
  document.getElementById("navHamburger").classList.toggle("open");
}

function closeMobileNav() {
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("navHamburger").classList.remove("open");
}

// Scroll spy — highlights nav link as user scrolls through sections
(function setupScrollSpy() {
  var sectionIds = [
    "section-dashboard",
    "section-profile",
    "section-planner",
    "section-health",
    "section-exercises",
    "section-motivation",
  ];

  function getLinkForSection(id) {
    return document.querySelector('.nav-link[href="#' + id + '"]');
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var link = getLinkForSection(entry.target.id);
          if (link) {
            document.querySelectorAll(".nav-link").forEach(function (l) {
              l.classList.remove("active");
            });
            link.classList.add("active");
          }
        }
      });
    },
    { rootMargin: "-10% 0px -70% 0px" },
  );

  sectionIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();

// ================================================
// QUOTE FADE TRANSITION SETUP
// ================================================
(function () {
  var quoteEl = document.getElementById("quoteText");
  if (quoteEl) {
    quoteEl.style.transition = "opacity 0.22s ease, transform 0.22s ease";
  }
})();

// ================================================
// SHOP — Redirect to shop.html
// ================================================
function navigateToShop() {
  window.location.href = "shop.html";
}

// ================================================
// INIT — runs when page first loads
// ================================================
showTodayDate();
loadFromStorage();
