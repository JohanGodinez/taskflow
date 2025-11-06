import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask } from '../services/taskService';

export const useTaskMutations = () => {
  const queryClient = useQueryClient();

  const createTaskMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      // Cuando se crea una tarea, invalidamos las queries de tareas
      // para que se vuelvan a cargar los datos actualizados.
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return { createTaskMutation };
};
