import { DashboardHeader } from '../components/DashboardHeader';
import { TaskColumn } from '../components/TaskColumn';
import { useTaskManager } from '../hooks/useTaskManager';

export default function DashboardPage() {
  const {
    columns,
    newTaskDialog,
    setNewTaskDialog,
    handleDragStart,
    handleDragOver,
    handleDrop,
    openNewTaskDialog,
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
      <DashboardHeader newTaskDialog={newTaskDialog} setNewTaskDialog={setNewTaskDialog} />
      <main className='p-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {columns.map((column) => (
            <TaskColumn
              key={column.id}
              column={column}
              handleDragStart={handleDragStart}
              handleDragOver={handleDragOver}
              handleDrop={handleDrop}
              openNewTaskDialog={openNewTaskDialog}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
