import type React from 'react';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { type Column, type Task } from '../types';
import { getTasks } from '../services/taskService';

const initialColumnDefinitions: Omit<Column, 'tasks'>[] = [
  { id: 'todo', title: 'Por Hacer' },
  { id: 'progress', title: 'En Progreso' },
  { id: 'review', title: 'En Revisión' },
  { id: 'done', title: 'Completado' },
];

export const useTaskManager = () => {
  const { data: fetchedTasks, isLoading, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const { data, error } = await getTasks();
      if (error) throw error;
      return data;
    },
  });

  const [columns, setColumns] = useState<Column[]>(initialColumnDefinitions.map(col => ({ ...col, tasks: [] })));
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [draggedFrom, setDraggedFrom] = useState<string | null>(null);
  const [newTaskDialog, setNewTaskDialog] = useState(false);

  useEffect(() => {
    if (fetchedTasks) {
      const newColumns: Column[] = initialColumnDefinitions.map(col => ({
        ...col,
        tasks: fetchedTasks.filter(task => task.status === col.id),
      }));
      setColumns(newColumns);
    }
  }, [fetchedTasks]);

  const handleDragStart = (task: Task, columnId: string) => {
    setDraggedTask(task);
    setDraggedFrom(columnId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();

    if (!draggedTask || !draggedFrom || draggedFrom === targetColumnId) {
      setDraggedTask(null);
      setDraggedFrom(null);
      return;
    }

    setColumns((prev) => {
      const newColumns = [...prev];
      const sourceColumn = newColumns.find((col) => col.id === draggedFrom);
      if (sourceColumn) {
        sourceColumn.tasks = sourceColumn.tasks.filter(
          (task) => task.id !== draggedTask.id
        );
      }

      const targetColumn = newColumns.find((col) => col.id === targetColumnId);
      if (targetColumn) {
        targetColumn.tasks.push(draggedTask);
      }

      return newColumns;
    });

    setDraggedTask(null);
    setDraggedFrom(null);
  };
  
  const openNewTaskDialog = () => setNewTaskDialog(true);

  return {
    columns,
    newTaskDialog,
    setNewTaskDialog,
    handleDragStart,
    handleDragOver,
    handleDrop,
    openNewTaskDialog,
    isLoading,
    error,
  };
};
