import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import { useTaskMutations } from '../hooks/useTaskMutations';

// Esquema de validación con Zod actualizado
const taskSchema = z.object({
  title: z.string().min(1, { message: 'El título es obligatorio.' }),
  description: z.string().optional(),
  assigneeName: z
    .string()
    .min(1, { message: 'El nombre del asignado es obligatorio.' }),
  priority: z.enum(['low', 'medium', 'high'], {
    message: 'Prioridad inválida.',
  }),
});

type TaskFormValues = z.infer<typeof taskSchema>;

interface NewTaskSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Función para generar iniciales desde un nombre
const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
};

export const NewTaskSheet = ({ open, onOpenChange }: NewTaskSheetProps) => {
  const { createTaskMutation } = useTaskMutations();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      priority: 'medium',
    },
  });

  const onSubmit = (data: TaskFormValues) => {
    createTaskMutation.mutate(
      {
        title: data.title,
        description: data.description || '',
        priority: data.priority,
        assignee: {
          name: data.assigneeName,
          avatar: '',
          initials: getInitials(data.assigneeName),
        },
        due_date: new Date().toISOString(),
      },
      {
        onSuccess: () => {
          reset();
          onOpenChange(false);
        },
      }
    );
  };

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetTrigger asChild>
        <Button size='sm'>
          <Plus className='h-4 w-4 mr-2' />
          Nueva Tarea
        </Button>
      </SheetTrigger>
      <SheetContent className='px-4'>
        <SheetHeader>
          <SheetTitle>Crear Nueva Tarea</SheetTitle>
          <SheetDescription>Agrega una nueva tarea al tablero</SheetDescription>
        </SheetHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='space-y-4'
        >
          <div>
            <Label htmlFor='title' className='mb-2'>Título</Label>
            <Input
              id='title'
              {...register('title')}
            />
            {errors.title && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.title.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor='description' className='mb-2'>Descripción</Label>
            <Textarea
              id='description'
              {...register('description')}
            />
          </div>
          <div className='flex gap-4'>
            <div className='flex-1'>
              <Label htmlFor='assigneeName' className='mb-2'>Asignado a</Label>
              <Input
                id='assigneeName'
                {...register('assigneeName')}
              />
              {errors.assigneeName && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.assigneeName.message}
                </p>
              )}
            </div>
            <div className='flex-1'>
              <Label htmlFor='priority' className='mb-2'>Prioridad</Label>
              <select
                id='priority'
                {...register('priority')}
                className='w-full p-2 border rounded-md bg-card'
              >
                <option value='low'>Baja</option>
                <option value='medium'>Media</option>
                <option value='high'>Alta</option>
              </select>
              {errors.priority && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.priority.message}
                </p>
              )}
            </div>
          </div>
          <Button
            type='submit'
            disabled={createTaskMutation.isPending}
            className='w-full'
          >
            {createTaskMutation.isPending ? 'Creando...' : 'Crear Tarea'}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
};
