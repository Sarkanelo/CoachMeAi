import { useQuery } from '@tanstack/react-query';
import { useAuth } from './AuthContext';
import {
  getScheduledWorkouts,
  getCompletedWorkouts,
  getProgramWorkoutTemplate,
  getStandaloneWorkoutTemplate,
  getProgram,
} from '../lib/queries';
import { Tables } from '../types/database';

type ScheduledWorkout = Tables<'scheduled_workouts'>;
type CompletedWorkout = Tables<'completed_workouts'>;
type ProgramWorkoutTemplate = Tables<'program_workout_templates'>;
type StandaloneWorkoutTemplate = Tables<'standalone_workout_templates'>;

interface DayData {
  date: string;
  dayName: string;
  isToday: boolean;
  plannedCount: number;
  completedCount: number;
}

interface TodaysWorkout {
  scheduledWorkoutId: string;
  workoutName: string;
  programName?: string;
  programId?: string;
  templateId: string;
  isProgramWorkout: boolean;
}

function getWeekBounds(date: Date): { start: string; end: string } {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day; // Sunday is 0
  const sunday = new Date(d.setDate(diff));
  sunday.setHours(0, 0, 0, 0);
  
  const saturday = new Date(sunday);
  saturday.setDate(sunday.getDate() + 6);
  saturday.setHours(23, 59, 59, 999);
  
  return {
    start: sunday.toISOString().split('T')[0],
    end: saturday.toISOString().split('T')[0],
  };
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function getDayName(date: Date): string {
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  return days[date.getDay()];
}

export function useHomeData() {
  const { user } = useAuth();
  const today = new Date();
  const weekBounds = getWeekBounds(today);
  const todayStr = formatDate(today);

  // Fetch scheduled workouts for the week
  const scheduledWorkoutsQuery = useQuery({
    queryKey: ['scheduledWorkouts', user?.id, weekBounds.start, weekBounds.end],
    queryFn: async () => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data, error } = await getScheduledWorkouts(user.id, weekBounds.start, weekBounds.end);
      if (error) throw error;
      return data || [];
    },
    enabled: !!user?.id,
  });

  // Fetch completed workouts (we'll filter by week in the component)
  const completedWorkoutsQuery = useQuery({
    queryKey: ['completedWorkouts', user?.id],
    queryFn: async () => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data, error } = await getCompletedWorkouts(user.id);
      if (error) throw error;
      return data || [];
    },
    enabled: !!user?.id,
  });

  // Process weekly data
  const weekData: DayData[] = [];
  const startDate = new Date(weekBounds.start);
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    const dateStr = formatDate(date);
    const isToday = dateStr === todayStr;
    
    const planned = scheduledWorkoutsQuery.data?.filter(
      (sw) => sw.scheduled_date === dateStr && sw.status === 'planned'
    ) || [];
    
    const completed = completedWorkoutsQuery.data?.filter((cw) => {
      const performedDate = formatDate(new Date(cw.performed_at));
      return performedDate === dateStr;
    }) || [];
    
    weekData.push({
      date: dateStr,
      dayName: getDayName(date),
      isToday,
      plannedCount: planned.length,
      completedCount: completed.length,
    });
  }

  // Get today's workout
  const todaysScheduledWorkout = scheduledWorkoutsQuery.data?.find(
    (sw) => sw.scheduled_date === todayStr && sw.status === 'planned'
  );

  // Fetch workout template details if we have a scheduled workout
  const workoutTemplateQuery = useQuery({
    queryKey: ['todaysWorkoutTemplate', user?.id, todaysScheduledWorkout?.id],
    queryFn: async (): Promise<TodaysWorkout | null> => {
      if (!user?.id || !todaysScheduledWorkout) return null;
      
      if (todaysScheduledWorkout.program_workout_template_id) {
        const { data, error } = await getProgramWorkoutTemplate(
          user.id,
          todaysScheduledWorkout.program_workout_template_id
        );
        if (error) throw error;
        if (!data) return null;
        
        // Fetch program name
        let programName: string | undefined;
        if (data.program_id) {
          const { data: programData, error: programError } = await getProgram(user.id, data.program_id);
          if (!programError && programData) {
            programName = programData.name;
          }
        }
        
        return {
          scheduledWorkoutId: todaysScheduledWorkout.id,
          workoutName: data.name,
          templateId: data.id,
          isProgramWorkout: true,
          programId: data.program_id,
          programName,
        };
      } else if (todaysScheduledWorkout.standalone_workout_template_id) {
        const { data, error } = await getStandaloneWorkoutTemplate(
          user.id,
          todaysScheduledWorkout.standalone_workout_template_id
        );
        if (error) throw error;
        if (!data) return null;
        
        return {
          scheduledWorkoutId: todaysScheduledWorkout.id,
          workoutName: data.name,
          templateId: data.id,
          isProgramWorkout: false,
        };
      }
      
      return null;
    },
    enabled: !!user?.id && !!todaysScheduledWorkout,
  });

  return {
    weekData,
    todaysWorkout: workoutTemplateQuery.data || null,
    isLoading:
      scheduledWorkoutsQuery.isLoading ||
      completedWorkoutsQuery.isLoading ||
      workoutTemplateQuery.isLoading,
    isError:
      scheduledWorkoutsQuery.isError ||
      completedWorkoutsQuery.isError ||
      workoutTemplateQuery.isError,
    error:
      scheduledWorkoutsQuery.error ||
      completedWorkoutsQuery.error ||
      workoutTemplateQuery.error,
  };
}
