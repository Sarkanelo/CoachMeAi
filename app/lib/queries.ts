import { supabase } from './supabase';
import { Database, TablesInsert, TablesUpdate } from '../types/database';

// Type helpers
type ProgramInsert = TablesInsert<'programs'>;
type ProgramUpdate = TablesUpdate<'programs'>;
type ExerciseDefinitionInsert = TablesInsert<'exercise_definitions'>;
type ExerciseDefinitionUpdate = TablesUpdate<'exercise_definitions'>;
type ProgramWorkoutTemplateInsert = TablesInsert<'program_workout_templates'>;
type ProgramWorkoutTemplateUpdate = TablesUpdate<'program_workout_templates'>;
type StandaloneWorkoutTemplateInsert = TablesInsert<'standalone_workout_templates'>;
type StandaloneWorkoutTemplateUpdate = TablesUpdate<'standalone_workout_templates'>;
type WorkoutExerciseTemplateInsert = TablesInsert<'workout_exercise_templates'>;
type WorkoutExerciseTemplateUpdate = TablesUpdate<'workout_exercise_templates'>;
type SetTemplateInsert = TablesInsert<'set_templates'>;
type SetTemplateUpdate = TablesUpdate<'set_templates'>;
type ScheduledWorkoutInsert = TablesInsert<'scheduled_workouts'>;
type ScheduledWorkoutUpdate = TablesUpdate<'scheduled_workouts'>;
type CompletedWorkoutInsert = TablesInsert<'completed_workouts'>;
type CompletedWorkoutUpdate = TablesUpdate<'completed_workouts'>;
type CompletedExerciseInsert = TablesInsert<'completed_exercises'>;
type CompletedExerciseUpdate = TablesUpdate<'completed_exercises'>;
type CompletedSetInsert = TablesInsert<'completed_sets'>;
type CompletedSetUpdate = TablesUpdate<'completed_sets'>;

// Programs
export const getPrograms = (userId: string) =>
  supabase.from('programs').select('*').eq('user_id', userId).order('created_at', { ascending: false });

export const getProgram = (userId: string, programId: string) =>
  supabase.from('programs').select('*').eq('user_id', userId).eq('id', programId).single();

export const createProgram = (userId: string, data: Omit<ProgramInsert, 'user_id'>) =>
  supabase.from('programs').insert({ ...data, user_id: userId }).select().single();

export const updateProgram = (userId: string, programId: string, data: Omit<ProgramUpdate, 'user_id'>) =>
  supabase.from('programs').update(data).eq('user_id', userId).eq('id', programId).select().single();

export const deleteProgram = (userId: string, programId: string) =>
  supabase.from('programs').delete().eq('user_id', userId).eq('id', programId);

// Exercise Definitions
export const getExerciseDefinitions = (userId: string) =>
  supabase.from('exercise_definitions').select('*').eq('user_id', userId).order('name', { ascending: true });

export const getExerciseDefinition = (userId: string, exerciseId: string) =>
  supabase.from('exercise_definitions').select('*').eq('user_id', userId).eq('id', exerciseId).single();

export const createExerciseDefinition = (userId: string, data: Omit<ExerciseDefinitionInsert, 'user_id'>) =>
  supabase.from('exercise_definitions').insert({ ...data, user_id: userId }).select().single();

export const updateExerciseDefinition = (userId: string, exerciseId: string, data: Omit<ExerciseDefinitionUpdate, 'user_id'>) =>
  supabase.from('exercise_definitions').update(data).eq('user_id', userId).eq('id', exerciseId).select().single();

export const deleteExerciseDefinition = (userId: string, exerciseId: string) =>
  supabase.from('exercise_definitions').delete().eq('user_id', userId).eq('id', exerciseId);

// Program Workout Templates
export const getProgramWorkoutTemplates = (userId: string, programId: string) =>
  supabase.from('program_workout_templates').select('*').eq('user_id', userId).eq('program_id', programId).order('week_index', { ascending: true }).order('day_index', { ascending: true });

export const getProgramWorkoutTemplate = (userId: string, templateId: string) =>
  supabase.from('program_workout_templates').select('*').eq('user_id', userId).eq('id', templateId).single();

export const createProgramWorkoutTemplate = (userId: string, data: Omit<ProgramWorkoutTemplateInsert, 'user_id'>) =>
  supabase.from('program_workout_templates').insert({ ...data, user_id: userId }).select().single();

export const updateProgramWorkoutTemplate = (userId: string, templateId: string, data: Omit<ProgramWorkoutTemplateUpdate, 'user_id'>) =>
  supabase.from('program_workout_templates').update(data).eq('user_id', userId).eq('id', templateId).select().single();

export const deleteProgramWorkoutTemplate = (userId: string, templateId: string) =>
  supabase.from('program_workout_templates').delete().eq('user_id', userId).eq('id', templateId);

// Standalone Workout Templates
export const getStandaloneWorkoutTemplates = (userId: string) =>
  supabase.from('standalone_workout_templates').select('*').eq('user_id', userId).order('created_at', { ascending: false });

export const getStandaloneWorkoutTemplate = (userId: string, templateId: string) =>
  supabase.from('standalone_workout_templates').select('*').eq('user_id', userId).eq('id', templateId).single();

export const createStandaloneWorkoutTemplate = (userId: string, data: Omit<StandaloneWorkoutTemplateInsert, 'user_id'>) =>
  supabase.from('standalone_workout_templates').insert({ ...data, user_id: userId }).select().single();

export const updateStandaloneWorkoutTemplate = (userId: string, templateId: string, data: Omit<StandaloneWorkoutTemplateUpdate, 'user_id'>) =>
  supabase.from('standalone_workout_templates').update(data).eq('user_id', userId).eq('id', templateId).select().single();

export const deleteStandaloneWorkoutTemplate = (userId: string, templateId: string) =>
  supabase.from('standalone_workout_templates').delete().eq('user_id', userId).eq('id', templateId);

// Workout Exercise Templates
export const getWorkoutExerciseTemplates = (userId: string, programWorkoutTemplateId?: string, standaloneWorkoutTemplateId?: string) => {
  let query = supabase.from('workout_exercise_templates').select('*').eq('user_id', userId);
  if (programWorkoutTemplateId) {
    query = query.eq('program_workout_template_id', programWorkoutTemplateId);
  }
  if (standaloneWorkoutTemplateId) {
    query = query.eq('standalone_workout_template_id', standaloneWorkoutTemplateId);
  }
  return query.order('order_index', { ascending: true });
};

export const createWorkoutExerciseTemplate = (userId: string, data: Omit<WorkoutExerciseTemplateInsert, 'user_id'>) =>
  supabase.from('workout_exercise_templates').insert({ ...data, user_id: userId }).select().single();

export const updateWorkoutExerciseTemplate = (userId: string, templateId: string, data: Omit<WorkoutExerciseTemplateUpdate, 'user_id'>) =>
  supabase.from('workout_exercise_templates').update(data).eq('user_id', userId).eq('id', templateId).select().single();

export const deleteWorkoutExerciseTemplate = (userId: string, templateId: string) =>
  supabase.from('workout_exercise_templates').delete().eq('user_id', userId).eq('id', templateId);

// Set Templates
export const getSetTemplates = (userId: string, workoutExerciseTemplateId: string) =>
  supabase.from('set_templates').select('*').eq('user_id', userId).eq('workout_exercise_template_id', workoutExerciseTemplateId).order('set_index', { ascending: true });

export const createSetTemplate = (userId: string, data: Omit<SetTemplateInsert, 'user_id'>) =>
  supabase.from('set_templates').insert({ ...data, user_id: userId }).select().single();

export const updateSetTemplate = (userId: string, templateId: string, data: Omit<SetTemplateUpdate, 'user_id'>) =>
  supabase.from('set_templates').update(data).eq('user_id', userId).eq('id', templateId).select().single();

export const deleteSetTemplate = (userId: string, templateId: string) =>
  supabase.from('set_templates').delete().eq('user_id', userId).eq('id', templateId);

// Scheduled Workouts
export const getScheduledWorkouts = (userId: string, startDate?: string, endDate?: string) => {
  let query = supabase.from('scheduled_workouts').select('*').eq('user_id', userId);
  if (startDate) {
    query = query.gte('scheduled_date', startDate);
  }
  if (endDate) {
    query = query.lte('scheduled_date', endDate);
  }
  return query.order('scheduled_date', { ascending: true });
};

export const getScheduledWorkout = (userId: string, scheduledWorkoutId: string) =>
  supabase.from('scheduled_workouts').select('*').eq('user_id', userId).eq('id', scheduledWorkoutId).single();

export const createScheduledWorkout = (userId: string, data: Omit<ScheduledWorkoutInsert, 'user_id'>) =>
  supabase.from('scheduled_workouts').insert({ ...data, user_id: userId }).select().single();

export const updateScheduledWorkout = (userId: string, scheduledWorkoutId: string, data: Omit<ScheduledWorkoutUpdate, 'user_id'>) =>
  supabase.from('scheduled_workouts').update(data).eq('user_id', userId).eq('id', scheduledWorkoutId).select().single();

export const deleteScheduledWorkout = (userId: string, scheduledWorkoutId: string) =>
  supabase.from('scheduled_workouts').delete().eq('user_id', userId).eq('id', scheduledWorkoutId);

// Completed Workouts
export const getCompletedWorkouts = (userId: string) =>
  supabase.from('completed_workouts').select('*').eq('user_id', userId).order('performed_at', { ascending: false });

export const getCompletedWorkout = (userId: string, workoutId: string) =>
  supabase.from('completed_workouts').select('*').eq('user_id', userId).eq('id', workoutId).single();

export const createCompletedWorkout = (userId: string, data: Omit<CompletedWorkoutInsert, 'user_id'>) =>
  supabase.from('completed_workouts').insert({ ...data, user_id: userId }).select().single();

export const updateCompletedWorkout = (userId: string, workoutId: string, data: Omit<CompletedWorkoutUpdate, 'user_id'>) =>
  supabase.from('completed_workouts').update(data).eq('user_id', userId).eq('id', workoutId).select().single();

export const deleteCompletedWorkout = (userId: string, workoutId: string) =>
  supabase.from('completed_workouts').delete().eq('user_id', userId).eq('id', workoutId);

// Completed Exercises
export const getCompletedExercises = (userId: string, completedWorkoutId: string) =>
  supabase.from('completed_exercises').select('*').eq('user_id', userId).eq('completed_workout_id', completedWorkoutId).order('order_index', { ascending: true });

export const createCompletedExercise = (userId: string, data: Omit<CompletedExerciseInsert, 'user_id'>) =>
  supabase.from('completed_exercises').insert({ ...data, user_id: userId }).select().single();

export const updateCompletedExercise = (userId: string, exerciseId: string, data: Omit<CompletedExerciseUpdate, 'user_id'>) =>
  supabase.from('completed_exercises').update(data).eq('user_id', userId).eq('id', exerciseId).select().single();

export const deleteCompletedExercise = (userId: string, exerciseId: string) =>
  supabase.from('completed_exercises').delete().eq('user_id', userId).eq('id', exerciseId);

// Completed Sets
export const getCompletedSets = (userId: string, completedExerciseId: string) =>
  supabase.from('completed_sets').select('*').eq('user_id', userId).eq('completed_exercise_id', completedExerciseId).order('set_index', { ascending: true });

export const createCompletedSet = (userId: string, data: Omit<CompletedSetInsert, 'user_id'>) =>
  supabase.from('completed_sets').insert({ ...data, user_id: userId }).select().single();

export const updateCompletedSet = (userId: string, setId: string, data: Omit<CompletedSetUpdate, 'user_id'>) =>
  supabase.from('completed_sets').update(data).eq('user_id', userId).eq('id', setId).select().single();

export const deleteCompletedSet = (userId: string, setId: string) =>
  supabase.from('completed_sets').delete().eq('user_id', userId).eq('id', setId);
