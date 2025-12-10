# AI Fitness Planner - Codebase Summary & Next Steps

**Date:** December 2024  
**Status:** MVP Development - Core Features Implemented  
**Framework:** React Native + Expo (TypeScript)  
**Backend:** Supabase (PostgreSQL)

---

## 📋 Executive Summary

The AI Fitness Planner app is a React Native + Expo application for building multi-week workout programs and tracking workouts. The codebase follows a clean, functional architecture with TypeScript throughout, using TanStack React Query for data management and Supabase as the backend.

**Current State:** Core foundation is solid with Exercise Bank, Workout Creation, and Home Screen implemented. Active Workout Session and Program Management are the next major features to build.

---

## 🏗️ Architecture Overview

### Tech Stack
- **Frontend:** React Native 0.76.5 + Expo ~52.0.0
- **Navigation:** React Navigation (Bottom Tabs + Drawer + Stack)
- **State Management:** TanStack React Query v5
- **Backend:** Supabase (PostgreSQL)
- **Language:** TypeScript 5.3.3
- **Styling:** StyleSheet with custom theme system

### Project Structure
```
app/
├── screens/          # Screen components
│   ├── HomeScreen.tsx ✅
│   ├── ExerciseBankScreen.tsx ✅
│   ├── CreateWorkoutScreen.tsx ✅
│   └── LoginScreen.tsx ✅
├── components/       # Reusable UI components
│   ├── BrutalistButton.tsx ✅
│   ├── BrutalistCard.tsx ✅
│   ├── WeeklyStrip.tsx ✅
│   ├── TodayWorkoutCard.tsx ✅
│   ├── QuickActions.tsx ✅
│   ├── ExerciseFormModal.tsx ✅
│   ├── ExerciseListItem.tsx ✅
│   ├── ExercisePickerModal.tsx ✅
│   ├── WorkoutExerciseCard.tsx ✅
│   └── SetConfigRow.tsx ✅
├── hooks/            # Custom hooks
│   ├── AuthContext.tsx ✅
│   ├── useExercises.ts ✅
│   ├── useHomeData.ts ✅
│   ├── usePrograms.ts ✅
│   └── useWorkoutBuilder.ts ✅
├── lib/              # Supabase & queries
│   ├── supabase.ts ✅
│   └── queries.ts ✅
├── types/            # TypeScript types
│   └── database.ts ✅ (Auto-generated from Supabase)
├── navigation/       # Navigation config
│   └── AppNavigator.tsx ✅
└── theme/           # Design system
    └── index.ts ✅
```

---

## ✅ What's Implemented

### 1. **Authentication & User Management**
- ✅ `AuthContext` with dev mode support (`EXPO_PUBLIC_DEV_MODE`)
- ✅ Login screen with error handling
- ✅ User session management via Supabase Auth
- ✅ Mock user support for development

### 2. **Exercise Bank (Complete)**
- ✅ Full CRUD operations for `exercise_definitions`
- ✅ Exercise types: `strength`, `reps_only`, `timed`, `distance`, `freeform`
- ✅ Exercise form modal with all fields (name, type, unit, tags, notes)
- ✅ Exercise list with edit/delete functionality
- ✅ Exercise picker modal for workout builder
- ✅ Hooks: `useExercises()`, `useCreateExercise()`, `useUpdateExercise()`, `useDeleteExercise()`

### 3. **Workout Creation (Complete)**
- ✅ Standalone workout template creation
- ✅ Add exercises from bank to workouts
- ✅ Configure sets per exercise (reps, weight, duration, distance)
- ✅ Reorder exercises (move up/down)
- ✅ Add/remove sets dynamically
- ✅ Edit existing standalone workouts
- ✅ Auto-schedule workouts to selected date
- ✅ Hook: `useWorkoutBuilder()` with full state management

### 4. **Home Screen (Complete)**
- ✅ Weekly strip (Sun-Sat) with planned/completed indicators
- ✅ Today's workout card with expandable exercise list
- ✅ Date selection (tap any day in weekly strip)
- ✅ Quick actions (New Program, New Workout, Exercise Bank)
- ✅ Program workout display (shows program name)
- ✅ Edit workout button (for standalone workouts only)
- ✅ Hook: `useHomeData()` for fetching scheduled/completed workouts

### 5. **Database Schema (Complete)**
All 10 core tables implemented in Supabase:
- ✅ `programs`
- ✅ `program_workout_templates`
- ✅ `standalone_workout_templates`
- ✅ `exercise_definitions`
- ✅ `workout_exercise_templates`
- ✅ `set_templates`
- ✅ `scheduled_workouts`
- ✅ `completed_workouts`
- ✅ `completed_exercises`
- ✅ `completed_sets`

**Note:** Database uses `user_id` field (not `device_id` as in PRD) - this is fine since auth is implemented.

### 6. **Design System**
- ✅ Brutalist/Off-White aesthetic theme
- ✅ Custom typography (Helvetica Neue headings, Courier New labels)
- ✅ Color palette (black, white, red accent, lime accent)
- ✅ Consistent spacing system
- ✅ BrutalistButton and BrutalistCard components

### 7. **Navigation**
- ✅ Bottom tab navigator (Home, Programs, History)
- ✅ Drawer navigator (Calendar, Settings)
- ✅ Stack navigator for modals/screens
- ✅ Navigation to Exercise Bank and Create Workout screens

---

## ❌ What's Missing (Next Steps)

### 1. **Active Workout Session** (HIGH PRIORITY)
**Status:** Not started - placeholder alert in HomeScreen

**Required Features:**
- [ ] Active workout screen (`ActiveWorkoutScreen.tsx`)
- [ ] Timer widget (stopwatch + countdown)
- [ ] Exercise list with expandable sets
- [ ] Set logging UI (actual reps/weight/duration/distance)
- [ ] "Same as plan" quick-fill button
- [ ] Add extra sets during workout
- [ ] Add ad-hoc exercises during workout
- [ ] Auto-save to `completed_workouts`, `completed_exercises`, `completed_sets`
- [ ] Finish workout button (updates duration, marks scheduled workout as completed)
- [ ] Resume workout capability

**Files to Create:**
- `app/screens/ActiveWorkoutScreen.tsx`
- `app/hooks/useActiveWorkout.ts` (optional, or handle in screen)
- `app/components/TimerWidget.tsx`
- `app/components/SetLogRow.tsx`

**Database Queries Needed:**
- `createCompletedWorkout()`, `updateCompletedWorkout()` ✅ (already in queries.ts)
- `createCompletedExercise()`, `updateCompletedExercise()` ✅
- `createCompletedSet()`, `updateCompletedSet()` ✅

### 2. **Program Management** (HIGH PRIORITY)
**Status:** Not started - placeholder alert in HomeScreen

**Required Features:**
- [ ] Programs screen (`ProgramsScreen.tsx`) - list all programs
- [ ] Create program screen (`CreateProgramScreen.tsx`)
- [ ] Program detail/edit screen
- [ ] Add weeks to program
- [ ] Add workout days to weeks (`program_workout_templates`)
- [ ] Duplicate workout days
- [ ] Duplicate entire weeks
- [ ] Schedule mode selection (calendar vs pace)
- [ ] Start date picker (for calendar mode)
- [ ] Generate scheduled workouts from program (calendar mode)

**Files to Create:**
- `app/screens/ProgramsScreen.tsx`
- `app/screens/CreateProgramScreen.tsx`
- `app/screens/ProgramDetailScreen.tsx`
- `app/hooks/useProgramBuilder.ts` (similar to useWorkoutBuilder)
- `app/components/WeekCard.tsx`
- `app/components/WorkoutDayCard.tsx`

**Database Queries:**
- Most program queries exist ✅ (`getPrograms`, `createProgram`, etc.)
- Need: Batch create scheduled workouts from program template

### 3. **History Screen** (MEDIUM PRIORITY)
**Status:** Placeholder component in AppNavigator

**Required Features:**
- [ ] List of completed workouts (ordered by `performed_at desc`)
- [ ] Workout detail screen (view planned vs actual)
- [ ] Edit completed workout (change actual values, notes)
- [ ] Delete completed workout

**Files to Create:**
- `app/screens/HistoryScreen.tsx` (replace placeholder)
- `app/screens/CompletedWorkoutDetailScreen.tsx`
- `app/components/CompletedWorkoutCard.tsx`
- `app/components/PlannedVsActualRow.tsx`

**Database Queries:**
- `getCompletedWorkouts()` ✅ (exists)
- `getCompletedWorkout()` ✅ (exists)
- `updateCompletedWorkout()` ✅ (exists)
- Need: Fetch completed exercises and sets with definitions

### 4. **Calendar Screen** (MEDIUM PRIORITY)
**Status:** Placeholder component in Drawer

**Required Features:**
- [ ] Monthly calendar grid view
- [ ] Indicators for planned vs completed workouts per day
- [ ] Tap date to see workouts for that day
- [ ] Start workout from calendar
- [ ] View completed workout details from calendar

**Files to Create:**
- `app/screens/CalendarScreen.tsx` (replace placeholder)
- `app/components/MonthCalendar.tsx`
- `app/components/DayWorkoutList.tsx`

**Database Queries:**
- `getScheduledWorkouts()` with date range ✅ (exists)
- `getCompletedWorkouts()` with date range (may need to add)

### 5. **Settings Screen** (LOW PRIORITY)
**Status:** Placeholder component in Drawer

**Required Features:**
- [ ] User profile (if auth expanded)
- [ ] App settings
- [ ] About/version info

---

## 🎨 Visual App Breakdown

### Current Navigation Structure
```
AppNavigator (Stack)
└── DrawerNavigator
    ├── MainTabs (Bottom Tabs)
    │   ├── Home ✅
    │   ├── Programs ❌ (placeholder)
    │   └── History ❌ (placeholder)
    ├── Calendar ❌ (placeholder)
    └── Settings ❌ (placeholder)
    └── Stack Screens
        ├── ExerciseBank ✅
        └── CreateWorkout ✅
```

### Screen Flow Diagram
```
┌─────────────────┐
│  LoginScreen    │ ✅
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   HomeScreen    │ ✅
│  ┌───────────┐  │
│  │WeeklyStrip│  │ ✅ Shows planned/completed
│  └───────────┘  │
│  ┌───────────┐  │
│  │Today Card │  │ ✅ Shows workout + exercises
│  └───────────┘  │
│  ┌───────────┐  │
│  │QuickActions│  │ ✅ New Program/Workout/Exercises
│  └───────────┘  │
└────────┬────────┘
         │
    ┌────┴────┬──────────┬────────────┐
    │         │          │            │
    ▼         ▼          ▼            ▼
┌─────────┐ ┌──────────┐ ┌─────────┐ ┌──────────┐
│Exercise │ │Create    │ │Programs │ │History   │
│Bank     │ │Workout   │ │Screen   │ │Screen    │
│✅       │ │✅        │ │❌       │ │❌        │
└─────────┘ └──────────┘ └─────────┘ └─────────┘
```

### Data Flow
```
User Action
    │
    ▼
React Component
    │
    ▼
Custom Hook (useExercises, useWorkoutBuilder, etc.)
    │
    ▼
TanStack React Query (useQuery/useMutation)
    │
    ▼
queries.ts (Supabase client functions)
    │
    ▼
Supabase Database
```

---

## 🚀 Next Steps for Tomorrow

### Priority 1: Active Workout Session
**Why:** This is the core user experience - logging workouts in the gym. Without this, users can't actually use the app for its primary purpose.

**Tasks:**
1. Create `ActiveWorkoutScreen.tsx`
   - Accept `scheduledWorkoutId` or `templateId` as navigation param
   - Load workout template with exercises and sets
   - Create initial `completed_workout` record
   - Track start time

2. Build Timer Component
   - Stopwatch (elapsed time)
   - Countdown timer (user sets seconds)
   - Simple start/pause/reset controls

3. Build Set Logging UI
   - For each set: show planned values (small text)
   - Input fields for actual reps/weight/duration/distance
   - "Same as plan" button (auto-fills from planned)
   - Checkbox/done indicator

4. Implement Auto-Save
   - On first set edit: create `completed_exercise`
   - On each set edit: create/update `completed_set`
   - Use React Query mutations with optimistic updates

5. Finish Workout Flow
   - Calculate total duration
   - Update `completed_workout.duration_sec`
   - Update `scheduled_workout.status = 'completed'`
   - Navigate back to Home

**Estimated Time:** 4-6 hours

### Priority 2: Program Management
**Why:** Users need to create multi-week programs (PPL, marathon plans, etc.). This is a core feature from the PRD.

**Tasks:**
1. Create `ProgramsScreen.tsx`
   - List all programs
   - "New Program" button
   - Tap program to view/edit

2. Create `CreateProgramScreen.tsx`
   - Program name, description
   - Schedule mode selector (calendar/pace)
   - Start date picker (if calendar mode)
   - Save program

3. Create `ProgramDetailScreen.tsx`
   - Show weeks and days
   - Add week button
   - Add workout day to week
   - Duplicate day/week functionality
   - Edit workout day (reuse CreateWorkoutScreen logic?)

4. Implement Workout Day Builder
   - Similar to standalone workout builder
   - Link to `program_workout_template_id` instead of `standalone_workout_template_id`
   - Set `week_index` and `day_index`

5. Calendar Mode Scheduling
   - When program has `start_date` and `schedule_mode = 'calendar'`
   - Generate `scheduled_workouts` for all workout days
   - Calculate dates based on `week_index` and `day_index`

**Estimated Time:** 6-8 hours

### Priority 3: History Screen
**Why:** Users need to review past workouts to track progress and guide future sessions.

**Tasks:**
1. Replace placeholder `HistoryScreen`
   - Fetch completed workouts
   - Display list (date, workout name, program)
   - Tap to view details

2. Create `CompletedWorkoutDetailScreen`
   - Show exercises and sets
   - Display planned vs actual side-by-side
   - Edit mode (update actual values)
   - Delete workout option

**Estimated Time:** 2-3 hours

### Priority 4: Calendar Screen
**Why:** Monthly view helps users see the big picture and plan ahead.

**Tasks:**
1. Replace placeholder `CalendarScreen`
   - Monthly grid component
   - Fetch scheduled/completed workouts for month
   - Indicators per day
   - Tap day to see workouts

2. Integrate with existing screens
   - Start workout from calendar
   - View completed workout from calendar

**Estimated Time:** 3-4 hours

---

## 🔧 Technical Notes

### Database Schema Notes
- All tables use `user_id` (from Supabase Auth) instead of `device_id` as in PRD
- This is fine since authentication is implemented
- RLS policies should filter by `user_id`

### Authentication
- Dev mode available via `EXPO_PUBLIC_DEV_MODE=true`
- In dev mode, any credentials work (mock user)
- Production uses real Supabase Auth

### State Management
- All data fetching via TanStack React Query
- Mutations invalidate relevant queries
- No global state store (Redux/Zustand) - not needed yet

### Styling
- Brutalist design system with Off-White/Nike aesthetic
- All components use `theme` object from `app/theme/index.ts`
- Consistent typography and spacing

### Error Handling
- React Query handles loading/error states
- Components show loading spinners and error messages
- User-friendly alerts for validation errors

---

## 📝 Code Quality Notes

### Strengths
- ✅ Full TypeScript with generated database types
- ✅ Consistent component structure
- ✅ Reusable hooks and components
- ✅ Clean separation of concerns
- ✅ Proper error handling

### Areas for Improvement
- Some TODOs in HomeScreen (Active Workout, Create Program)
- Placeholder screens need implementation
- Could add unit tests (not in scope for MVP)
- Could optimize queries (add indexes if needed)

---

## 🎯 Success Criteria (From PRD)

### V1 Goals Status
- ✅ Replace notebooks with single source of truth (database implemented)
- ⚠️ Quick to build programs (workout builder done, program builder missing)
- ⚠️ Easy to run workouts (workout builder done, active session missing)
- ✅ Support multiple workout styles (flexible schema supports all types)
- ✅ Supabase implementation (complete)

### Remaining for MVP
- [ ] User can create a 6-week PPL program (need program builder)
- [ ] User can create HIIT/circuit workout (workout builder ✅)
- [ ] User can create running workout (workout builder ✅)
- [ ] View on weekly strip (✅) and monthly calendar (❌)
- [ ] Run workout in Active Session (❌)
- [ ] Review in History (❌)
- [ ] Two taps to start workout (need active session)
- [ ] One interaction to log set (need active session)

---

## 🚦 Getting Started Tomorrow

1. **Start with Active Workout Session**
   - This unlocks the core user flow
   - Can test with existing standalone workouts

2. **Then Program Management**
   - Enables multi-week program creation
   - Users can build PPL, marathon plans, etc.

3. **Polish with History & Calendar**
   - Complete the user journey
   - Add convenience features

**Recommended Order:**
1. Active Workout Screen (4-6 hours)
2. Programs Screen + Create Program (2-3 hours)
3. Program Detail + Workout Days (3-4 hours)
4. History Screen (2-3 hours)
5. Calendar Screen (3-4 hours)

**Total Estimated Time:** 14-20 hours of focused development

---

## 📚 Key Files Reference

### Most Important Files
- `app/screens/HomeScreen.tsx` - Main entry point
- `app/hooks/useWorkoutBuilder.ts` - Workout creation logic (reference for program builder)
- `app/lib/queries.ts` - All database operations
- `app/types/database.ts` - TypeScript types (auto-generated)
- `app/navigation/AppNavigator.tsx` - Navigation structure

### Component Patterns
- Look at `WorkoutExerciseCard.tsx` for complex component structure
- Look at `BrutalistButton.tsx` for reusable component pattern
- Look at `useWorkoutBuilder.ts` for state management pattern

---

## 🎨 Design System Reference

**Colors:**
- Primary: `#000000` (black)
- Secondary: `#FFFFFF` (white)
- Accent: `#FF3B30` (red)
- Accent Cool: `#CCFF00` (lime)
- Background: `#F2F2F2` (off-white)
- Surface: `#E6E6E6` (light grey)

**Typography:**
- Headings: Helvetica Neue, 900 weight, uppercase
- Labels: Courier New, 12px, uppercase, letter-spacing: 1

**Spacing:**
- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px

---

## 🔗 Related Documentation

- PRD: `/Users/nebojsa/Desktop/AI_Fitness_Planner_PRD_v1.1.md`
- README: `README.md`
- Setup Guides: `USER_SETUP.md`, `GITHUB_SETUP.md`

---

**End of Summary**
