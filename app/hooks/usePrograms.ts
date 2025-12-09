import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './AuthContext';
import {
  getPrograms,
  getProgram,
  createProgram,
  updateProgram,
  deleteProgram,
} from '../lib/queries';
import { TablesInsert, TablesUpdate } from '../types/database';

type ProgramInsert = Omit<TablesInsert<'programs'>, 'user_id'>;
type ProgramUpdate = Omit<TablesUpdate<'programs'>, 'user_id'>;

export function usePrograms() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['programs', user?.id],
    queryFn: async () => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data, error } = await getPrograms(user.id);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id,
  });
}

export function useProgram(programId: string | null) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['program', user?.id, programId],
    queryFn: async () => {
      if (!user?.id || !programId) throw new Error('User not authenticated or Program ID not available');
      const { data, error } = await getProgram(user.id, programId);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !!programId,
  });
}

export function useCreateProgram() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ProgramInsert) => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data: result, error } = await createProgram(user.id, data);
      if (error) throw error;
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['programs', user?.id] });
    },
  });
}

export function useUpdateProgram() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ programId, data }: { programId: string; data: ProgramUpdate }) => {
      if (!user?.id) throw new Error('User not authenticated');
      const { data: result, error } = await updateProgram(user.id, programId, data);
      if (error) throw error;
      return result;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['programs', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['program', user?.id, variables.programId] });
    },
  });
}

export function useDeleteProgram() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (programId: string) => {
      if (!user?.id) throw new Error('User not authenticated');
      const { error } = await deleteProgram(user.id, programId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['programs', user?.id] });
    },
  });
}
