import type React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { type Column, type Task } from '../types';
import { TaskCard } from './TaskCard';

interface TaskColumnProps {
  column: Column;
  handleDragStart: (task: Task, columnId: string) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent, targetColumnId: string) => void;
  openNewTaskDialog: () => void;
}

export const TaskColumn = ({
  column,
  handleDragStart,
  handleDragOver,
  handleDrop,
  openNewTaskDialog,
}: TaskColumnProps) => {
  return (
    <div className='bg-muted rounded-lg p-4'>
      <div className='flex items-center justify-between mb-4'>
        <h3 className='font-semibold text-foreground'>{column.title}</h3>
        <Badge variant='secondary' className='text-xs'>
          {column.tasks.length}
        </Badge>
      </div>

      <div
        className='min-h-[400px]'
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, column.id)}
      >
        {column.tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            columnId={column.id}
            handleDragStart={handleDragStart}
          />
        ))}

        <Button
          variant='ghost'
          className='w-full border-2 border-dashed border-gray-300 h-12 text-gray-500 hover:border-gray-400 hover:text-gray-600'
          onClick={openNewTaskDialog}
        >
          <Plus className='h-4 w-4 mr-2' />
          Agregar tarea
        </Button>
      </div>
    </div>
  );
};
