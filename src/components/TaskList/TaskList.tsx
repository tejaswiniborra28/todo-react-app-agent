import React, { useEffect, useRef } from 'react';
import type { Task } from '../../types/Task';
import TaskItem from '../TaskItem/TaskItem';
import EmptyState from '../EmptyState/EmptyState';
import './TaskList.css';

interface TaskListProps {
  tasks: Task[];
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
  onAddTaskClick: () => void;
}

/**
 * TaskList Component
 * Displays all tasks in a vertical list format with support for editing, deleting, and toggling completion
 * 
 * Accessibility Features:
 * - aria-label for screen readers
 * - Semantic HTML with <ul> and <li> elements
 * - Keyboard navigation support (Tab to cycle through items)
 * - ARIA roles and attributes for proper semantics
 * - Focus management
 * 
 * Responsive Design:
 * - Desktop: Full width list with padding
 * - Mobile: Stack layout with touch-friendly spacing (min 44px height for items)
 * 
 * Component Hierarchy:
 * - Displays empty state when no tasks exist
 * - Renders TaskItem for each task
 * - Supports all task operations (edit, delete, toggle)
 */
export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onEditTask,
  onDeleteTask,
  onToggleComplete,
  onAddTaskClick,
}) => {
  const listRef = useRef<HTMLUListElement>(null);

  // Handle keyboard navigation (Tab key cycles through items)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && listRef.current) {
        // Allow default Tab behavior for proper keyboard navigation
        // Focus management is handled by browser
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Render empty state when no tasks exist
  if (tasks.length === 0) {
    return <EmptyState onAddTaskClick={onAddTaskClick} />;
  }

  // Calculate completed and total tasks for aria-label
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;

  return (
    <div id="task-list-container" className="task-list-container">
      <div className="task-list__header">
        <h2 className="task-list__title">My Tasks</h2>
        <span className="task-list__stats" aria-live="polite">
          {completedCount} of {totalCount} completed
        </span>
      </div>

      <ul
        id="task-list"
        ref={listRef}
        className="task-list"
        aria-label={`Task list with ${totalCount} items, ${completedCount} completed`}
        role="list"
      >
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </ul>

      {/* Live region for screen reader announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {totalCount} tasks displayed
      </div>
    </div>
  );
};

export default TaskList;
