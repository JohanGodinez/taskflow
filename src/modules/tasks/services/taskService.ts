import { supabase } from '@/shared/services/supabase';
import { type Task } from '../types';

// El tipo para crear una nueva tarea podría omitir campos generados por la DB
export type NewTask = Omit<Task, 'id'>;

/**
 * Crea una nueva tarea en la base de datos.
 * @param task - El objeto de la tarea a crear.
 */
export const createTask = async (task: NewTask) => {
  const { data, error } = await supabase
    .from('tasks')
    .insert([{
      ...task,
      // Asegúrate de que el estado se incluya si no viene en el objeto task
      status: 'todo', 
    }])
    .select()
    .single();

  return { data, error };
};

/**
 * Obtiene todas las tareas del usuario actual desde la base de datos.
 */
export const getTasks = async (): Promise<{ data: Task[] | null; error: Error | null }> => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching tasks:', error);
    return { data: null, error };
  }

  return { data: data as Task[], error: null };
};
