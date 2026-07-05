/**
 * Task Interface
 * Represents a single task in the Todo application
 */
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Task payload for creating a new task
 */
export interface NewTask {
  title: string;
  description?: string;
}

/**
 * Task payload for updating an existing task
 */
export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}
