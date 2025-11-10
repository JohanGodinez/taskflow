import { useState } from 'react';
import { TaskColumn } from '../components/TaskColumn';
import { NewTaskSheet } from '../components/NewTaskSheet';
import { useTaskManager } from '../hooks/useTaskManager';

export default function DashboardPage() {
  const [isNewTaskSheetOpen, setIsNewTaskSheetOpen] = useState(false);
  const {
    columns,
    handleDragStart,
    handleDragOver,
    handleDrop,
    isLoading,
    error,
  } = useTaskManager();

  if (isLoading) {
    return (
      <div className='min-h-screen bg-background flex items-center justify-center'>
        <p className='text-foreground text-lg'>Cargando tareas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className='min-h-screen bg-background flex items-center justify-center'>
        <p className='text-red-500 text-lg'>Error al cargar las tareas: {error.message}</p>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-background'>
      <main className='p-6'>
        <div className='flex justify-end mb-6'>
          <NewTaskSheet
            open={isNewTaskSheetOpen}
            onOpenChange={setIsNewTaskSheetOpen}
          />
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {columns.map((column) => (
            <TaskColumn
              key={column.id}
              column={column}
              handleDragStart={handleDragStart}
              handleDragOver={handleDragOver}
              handleDrop={handleDrop}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
