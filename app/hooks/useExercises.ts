import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './AuthContext';
import {
  getExerciseDefinitions,
  getExerciseDefinition,
  createExerciseDefinition,
  updateExerciseDefinition,
  deleteExerciseDefinition,
} from '../lib/queries';
import { TablesInsert, TablesUpdate } from '../types/database';

type ExerciseDefinitionInsert = Omit<TablesInsert<'exercise_definitions'>, 'user_id'>;
type ExerciseDefinitionUpdate = Omit<TablesUpdate<'exercise_definitions'>, 'user_id'>;

export function useExercises() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['exercises', user?.id],
    queryFn: async () => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data, error } = await getExerciseDefinitions(user.id);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id,
  });
}

export function useExercise(exerciseId: string | null) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['exercise', user?.id, exerciseId],
    queryFn: async () => {
      if (!user?.id || !exerciseId) throw new Error('User not authenticated or Exercise ID not available');
      const { data, error } = await getExerciseDefinition(user.id, exerciseId);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !!exerciseId,
  });
}

export function useCreateExercise() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ExerciseDefinitionInsert) => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data: result, error } = await createExerciseDefinition(user.id, data);
      if (error) throw error;
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exercises', user?.id] });
    },
  });
}

export function useUpdateExercise() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ exerciseId, data }: { exerciseId: string; data: ExerciseDefinitionUpdate }) => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data: result, error } = await updateExerciseDefinition(user.id, exerciseId, data);
      if (error) throw error;
      return result;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['exercises', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['exercise', user?.id, variables.exerciseId] });
    },
  });
}

export function useDeleteExercise() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (exerciseId: string) => {
      if (!user?.id) throw new Error('User not authenticated');
      const { error } = await deleteExerciseDefinition(user.id, exerciseId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exercises', user?.id] });
    },
  });
}
