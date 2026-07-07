import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Task, NewTask, UpdateTaskPayload } from '../types/Task';

interface TaskContextType {
  tasks: Task[];
  addTask: (task: NewTask) => void;
  updateTask: (id: string, updates: UpdateTaskPayload) => void;
  deleteTask: (id: string) => void;
  toggleComplete: (id: string) => void;
  loading: boolean;
  error: string | null;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}

/**
 * TaskProvider
 * Provides task state management and operations to the entire application
 * Persists tasks to localStorage automatically
 */
export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      setLoading(true);
      const stored = localStorage.getItem('tasks');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        const tasksWithDates = parsed.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
        }));
        setTasks(tasksWithDates);
      }
      setError(null);
    } catch (err) {
      console.error('Failed to load tasks from localStorage:', err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
      setIsInitialized(true);
    }
  }, []);

  // Persist tasks to localStorage whenever they change
  useEffect(() => {
    if (isInitialized && !loading) {
      try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        setError(null);
      } catch (err) {
        console.error('Failed to save tasks to localStorage:', err);
        if (err instanceof DOMException && err.name === 'QuotaExceededError') {
          setError('Storage full - please delete some tasks');
        } else {
          setError('Failed to save tasks');
        }
      }
    }
  }, [tasks, loading, isInitialized]);

  const addTask = (newTask: NewTask) => {
    try {
      const task: Task = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        title: newTask.title,
        description: newTask.description || undefined,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setTasks((prev) => [task, ...prev]);
      setError(null);
    } catch (err) {
      console.error('Failed to add task:', err);
      setError('Failed to add task');
    }
  };

  const updateTask = (id: string, updates: UpdateTaskPayload) => {
    try {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id
            ? {
                ...task,
                ...updates,
                updatedAt: new Date(),
              }
            : task
        )
      );
      setError(null);
    } catch (err) {
      console.error('Failed to update task:', err);
      setError('Failed to update task');
    }
  };

  const deleteTask = (id: string) => {
    try {
      setTasks((prev) => prev.filter((task) => task.id !== id));
      setError(null);
    } catch (err) {
      console.error('Failed to delete task:', err);
      setError('Failed to delete task');
    }
  };

  const toggleComplete = (id: string) => {
    try {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id
            ? {
                ...task,
                completed: !task.completed,
                updatedAt: new Date(),
              }
            : task
        )
      );
      setError(null);
    } catch (err) {
      console.error('Failed to toggle task completion:', err);
      setError('Failed to toggle task completion');
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleComplete,
        loading,
        error,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

/**
 * useTask Hook
 * Provides access to the task context and operations
 */
export const useTask = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export default TaskContext;
