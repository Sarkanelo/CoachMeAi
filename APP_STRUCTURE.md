# AI Fitness Planner - Visual App Structure

## 📱 Screen Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                    App.tsx (Root)                            │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              QueryClientProvider                       │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │              AuthProvider                       │  │  │
│  │  │  ┌───────────────────────────────────────────┐ │  │  │
│  │  │  │         AppNavigator (Stack)               │ │  │  │
│  │  │  │  ┌─────────────────────────────────────┐ │ │  │  │
│  │  │  │  │    DrawerNavigator                    │ │ │  │  │
│  │  │  │  │  ┌─────────────────────────────────┐ │ │ │  │  │
│  │  │  │  │  │   MainTabs (Bottom Tabs)        │ │ │ │  │  │
│  │  │  │  │  │  ┌───────────────────────────┐ │ │ │ │  │  │
│  │  │  │  │  │  │  HomeScreen ✅             │ │ │ │ │  │  │
│  │  │  │  │  │  │  ProgramsScreen ❌         │ │ │ │ │  │  │
│  │  │  │  │  │  │  HistoryScreen ❌          │ │ │ │ │  │  │
│  │  │  │  │  │  └───────────────────────────┘ │ │ │ │  │  │
│  │  │  │  │  └─────────────────────────────────┘ │ │ │  │  │
│  │  │  │  │  ┌─────────────────────────────────┐ │ │  │  │
│  │  │  │  │  │   CalendarScreen ❌             │ │ │  │  │
│  │  │  │  │  │   SettingsScreen ❌             │ │ │  │  │
│  │  │  │  │  └─────────────────────────────────┘ │ │  │  │
│  │  │  │  └─────────────────────────────────────┘ │  │  │
│  │  │  │  ┌─────────────────────────────────────┐ │  │  │
│  │  │  │  │   Stack Screens                      │ │  │  │
│  │  │  │  │   ExerciseBankScreen ✅              │ │  │  │
│  │  │  │  │   CreateWorkoutScreen ✅             │ │  │  │
│  │  │  │  └─────────────────────────────────────┘ │  │  │
│  │  │  └───────────────────────────────────────────┘ │  │
│  │  └───────────────────────────────────────────────┘  │
│  └───────────────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────┘
```

## 🏠 Home Screen Breakdown

```
┌─────────────────────────────────────────────────────────┐
│                    HomeScreen                             │
├─────────────────────────────────────────────────────────┤
│  [DEV MODE BANNER] (if dev mode)                         │
│                                                           │
│  ┌───────────────────────────────────────────────────┐ │
│  │  TODAY / SELECTED DAY                              │ │
│  │  Monday, December 2, 2024                         │ │
│  └───────────────────────────────────────────────────┘ │
│                                                           │
│  ┌───────────────────────────────────────────────────┐ │
│  │  WeeklyStrip Component                             │ │
│  │  ┌───┬───┬───┬───┬───┬───┬───┐                     │ │
│  │  │SUN│MON│TUE│WED│THU│FRI│SAT│                     │ │
│  │  │ ○ │ ● │ ○ │ ○ │ ○ │ ○ │ ○ │                     │ │
│  │  └───┴───┴───┴───┴───┴───┴───┘                     │ │
│  │  (● = planned/completed, ○ = empty)                │ │
│  └───────────────────────────────────────────────────┘ │
│                                                           │
│  ┌───────────────────────────────────────────────────┐ │
│  │  TodayWorkoutCard                                   │ │
│  │  ┌───────────────────────────────────────────────┐ │ │
│  │  │ TODAY'S WORKOUT          [EDIT] [12:34]       │ │ │
│  │  │ "Push Day"                                    │ │ │
│  │  │ FROM: 6-WEEK PPL                              │ │ │
│  │  │ ▶ 5 EXERCISES                                  │ │ │
│  │  │                                                │ │ │
│  │  │ [START WORKOUT]                                │ │ │
│  │  └───────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────┘ │
│                                                           │
│  ┌───────────────────────────────────────────────────┐ │
│  │  QuickActions                                      │ │
│  │  ┌──────────┬──────────┬──────────┐              │ │
│  │  │    +     │    +     │   📋     │              │ │
│  │  │ PROGRAM  │ WORKOUT  │EXERCISES │              │ │
│  │  └──────────┴──────────┴──────────┘              │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## 🏋️ Workout Creation Flow

```
User taps "NEW WORKOUT"
         │
         ▼
┌────────────────────────┐
│ CreateWorkoutScreen    │
├────────────────────────┤
│ [CANCEL]  NEW WORKOUT  │
│                        │
│ WORKOUT NAME *         │
│ [Push Day        ]     │
│                        │
│ WORKOUT NOTES          │
│ [Optional notes...]    │
│                        │
│ EXERCISES (2)          │
│ ┌──────────────────┐  │
│ │ 1. Bench Press   │  │
│ │    Set 1: 5x225  │  │
│ │    Set 2: 5x225  │  │
│ │    Set 3: 5x225  │  │
│ └──────────────────┘  │
│ ┌──────────────────┐  │
│ │ 2. Overhead Press│  │
│ │    Set 1: 5x135  │  │
│ │    Set 2: 5x135  │  │
│ └──────────────────┘  │
│                        │
│ [+ ADD EXERCISE]       │
│                        │
│ [SAVE]                 │
└────────────────────────┘
         │
         ▼
    Save to Supabase
    (creates template + scheduled workout)
         │
         ▼
    Navigate back to Home
```

## 📚 Exercise Bank Flow

```
User taps "EXERCISES"
         │
         ▼
┌────────────────────────┐
│ ExerciseBankScreen     │
├────────────────────────┤
│ ← BACK  EXERCISE BANK  │
│        3 EXERCISES      │
│                        │
│ [+ NEW EXERCISE]       │
│                        │
│ ┌──────────────────┐  │
│ │ Bench Press      │  │
│ │ Type: Strength   │  │
│ │ Unit: lb         │  │
│ │ [EDIT] [DELETE]  │  │
│ └──────────────────┘  │
│ ┌──────────────────┐  │
│ │ Running          │  │
│ │ Type: Distance   │  │
│ │ Unit: mi         │  │
│ │ [EDIT] [DELETE]  │  │
│ └──────────────────┘  │
└────────────────────────┘
         │
    Tap exercise or [+ NEW]
         ▼
┌────────────────────────┐
│ ExerciseFormModal      │
├────────────────────────┤
│ EXERCISE NAME *        │
│ [Bench Press      ]    │
│                        │
│ TYPE *                 │
│ [Strength ▼]           │
│                        │
│ DEFAULT UNIT           │
│ [lb ▼]                 │
│                        │
│ TAGS                   │
│ [chest, upper]         │
│                        │
│ DEFAULT NOTES          │
│ [Optional...]          │
│                        │
│ [CANCEL] [SAVE]        │
└────────────────────────┘
```

## 🔄 Data Flow Architecture

```
┌─────────────┐
│   Component │
│  (Screen/   │
│   Component)│
└──────┬──────┘
       │
       │ Uses hook
       ▼
┌─────────────┐
│ Custom Hook │
│ (useExercises│
│ usePrograms │
│ etc.)       │
└──────┬──────┘
       │
       │ Uses React Query
       ▼
┌─────────────┐
│ React Query │
│ (useQuery/  │
│ useMutation)│
└──────┬──────┘
       │
       │ Calls query function
       ▼
┌─────────────┐
│ queries.ts  │
│ (Supabase   │
│  functions) │
└──────┬──────┘
       │
       │ Uses Supabase client
       ▼
┌─────────────┐
│ supabase.ts │
│ (Client)    │
└──────┬──────┘
       │
       │ HTTP requests
       ▼
┌─────────────┐
│  Supabase   │
│  Database   │
└─────────────┘
```

## 🗄️ Database Relationships

```
programs
  │
  ├──► program_workout_templates
  │      │
  │      └──► workout_exercise_templates
  │             │
  │             ├──► exercise_definitions
  │             │
  │             └──► set_templates
  │
  └──► scheduled_workouts
         │
         └──► completed_workouts
                │
                └──► completed_exercises
                       │
                       └──► completed_sets

standalone_workout_templates
  │
  ├──► workout_exercise_templates
  │      │
  │      ├──► exercise_definitions
  │      │
  │      └──► set_templates
  │
  └──► scheduled_workouts
         │
         └──► completed_workouts
                │
                └──► completed_exercises
                       │
                       └──► completed_sets
```

## 🎯 User Journey Map

### Current (Implemented)
```
1. Login ✅
   │
   ▼
2. Home Screen ✅
   │
   ├──► View weekly strip ✅
   ├──► See today's workout ✅
   ├──► Tap "EXERCISES" → Exercise Bank ✅
   │     └──► Create/Edit exercises ✅
   │
   └──► Tap "NEW WORKOUT" → Create Workout ✅
         └──► Add exercises, configure sets ✅
         └──► Save → Scheduled on selected date ✅
```

### Missing (To Implement)
```
2. Home Screen
   │
   ├──► Tap "NEW PROGRAM" → Create Program ❌
   │     └──► Add weeks, workout days ❌
   │     └──► Schedule mode (calendar/pace) ❌
   │
   └──► Tap "START WORKOUT" → Active Workout ❌
         └──► Timer, log sets ❌
         └──► Finish → Save to history ❌

3. Programs Tab ❌
   └──► List programs
   └──► View/Edit program details

4. History Tab ❌
   └──► List completed workouts
   └──► View planned vs actual

5. Calendar (Drawer) ❌
   └──► Monthly view
   └──► Tap day → View workouts
```

## 🎨 Component Hierarchy

### HomeScreen Components
```
HomeScreen
├── WeeklyStrip
│   └── DayButton (x7)
├── TodayWorkoutCard
│   ├── Header
│   ├── Content (expandable)
│   └── BrutalistButton ("START WORKOUT")
└── QuickActions
    └── ActionButton (x3)
```

### CreateWorkoutScreen Components
```
CreateWorkoutScreen
├── Header (Cancel/Save)
├── NameInput
├── NotesInput
├── WorkoutExerciseCard (xN)
│   ├── ExerciseHeader
│   ├── SetConfigRow (xN)
│   └── ActionButtons
└── ExercisePickerModal
    └── ExerciseListItem (xN)
```

### ExerciseBankScreen Components
```
ExerciseBankScreen
├── Header
├── BrutalistButton ("NEW EXERCISE")
└── ExerciseListItem (xN)
    └── ActionButtons
└── ExerciseFormModal
    ├── NameInput
    ├── TypePicker
    ├── UnitInput
    ├── TagsInput
    └── NotesInput
```

## 📊 State Management Flow

### Workout Builder Example
```
useWorkoutBuilder()
  ├── Local State
  │   ├── workoutName (string)
  │   ├── workoutNotes (string)
  │   └── exercises (WorkoutBuilderExercise[])
  │
  ├── Actions
  │   ├── addExercise()
  │   ├── removeExercise()
  │   ├── reorderExercises()
  │   ├── addSet()
  │   ├── updateSet()
  │   └── removeSet()
  │
  └── Save Mutation
      └── createStandaloneWorkoutWithExercisesAndSets()
          └── Invalidates queries
              └── Refetches HomeScreen data
```

## 🔐 Authentication Flow

```
App Start
  │
  ├──► Check EXPO_PUBLIC_DEV_MODE
  │     │
  │     ├──► true → Mock user ✅
  │     │
  │     └──► false → Check Supabase session
  │            │
  │            ├──► Has session → User ✅
  │            │
  │            └──► No session → LoginScreen ✅
  │
  └──► AuthProvider manages state
      └──► AppContent renders based on user
```

---

**Legend:**
- ✅ = Implemented
- ❌ = Not implemented (next steps)
- ⚠️ = Partially implemented
