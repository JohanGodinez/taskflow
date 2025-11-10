import type React from 'react';
import { Badge } from '@/components/ui/badge';
import { type Column, type Task } from '../types';
import { TaskCard } from './TaskCard';

interface TaskColumnProps {
  column: Column;
  handleDragStart: (task: Task, columnId: string) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent, targetColumnId: string) => void;
}

export const TaskColumn = ({
  column,
  handleDragStart,
  handleDragOver,
  handleDrop,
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
        className='min-h-[600px]'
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
      </div>
    </div>
  );
};
