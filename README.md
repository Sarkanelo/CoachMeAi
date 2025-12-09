# AI Fitness Planner

A React Native + Expo fitness app for building multi-week workout programs and tracking workouts.

## Setup

### Environment Variables

Create a `.env` file in the root directory with:

```
EXPO_PUBLIC_SUPABASE_URL=https://myziyikblllncfplliwq.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_5XcOQNbCcLZqgoIPvG-zJw_08vqm0aw
```

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

Then press `i` for iOS simulator or `a` for Android emulator.

## Project Structure

```
app/
  screens/          # Screen components (HomeScreen, ProgramsScreen, etc.)
  components/       # Reusable UI components
  hooks/            # Custom hooks (usePrograms, useExercises, useDeviceId)
  lib/              # Supabase client and query helpers
  types/            # TypeScript types (database schema)
  navigation/       # Navigation configuration
```

## Key Features

- **Device-based identification**: Each device has a unique `device_id` stored in AsyncStorage
- **Supabase backend**: All data stored in Supabase with Row Level Security
- **React Query**: Data fetching and caching via TanStack Query
- **Type-safe**: Full TypeScript types generated from Supabase schema

## Database Schema

The app uses 10 core tables:
- `programs` - Multi-week training programs
- `program_workout_templates` - Workout days within programs
- `standalone_workout_templates` - One-off workouts
- `exercise_definitions` - User's exercise bank
- `workout_exercise_templates` - Exercises in workout templates
- `set_templates` - Planned sets
- `scheduled_workouts` - Calendar entries
- `completed_workouts` - Actual workout logs
- `completed_exercises` - Logged exercises
- `completed_sets` - Logged sets

All tables include `device_id` for device-based data isolation.

## Next Steps

- Implement HomeScreen with weekly strip and today's workout
- Build ProgramsScreen for creating/editing programs
- Create HistoryScreen for viewing completed workouts
- Add CalendarScreen for monthly view
- Implement Active Workout Session UI
