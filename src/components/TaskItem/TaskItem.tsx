import React from 'react';
import type { Task } from '../../types/Task';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
}

/**
 * TaskItem Component
 * Represents a single task in the task list
 * 
 * Accessibility Features:
 * - aria-checked for checkbox state
 * - aria-label for screen readers
 * - Keyboard navigation support
 * - Semantic HTML structure
 */
export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onEditTask,
  onDeleteTask,
  onToggleComplete,
}) => {
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    onToggleComplete(task.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLLIElement>) => {
    // Allow space bar to toggle completion when focused on checkbox
    if (e.key === ' ') {
      e.preventDefault();
      onToggleComplete(task.id);
    }
    // Allow Delete key to open delete confirmation
    if (e.key === 'Delete') {
      e.preventDefault();
      onDeleteTask(task.id);
    }
  };

  const formattedDate = task.updatedAt
    ? new Date(task.updatedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '';

  return (
    <li
      className={`task-item ${task.completed ? 'task-item--completed' : ''}`}
      role="listitem"
      onKeyDown={handleKeyDown}
    >
      <div className="task-item__content">
        {/* Completion Checkbox */}
        <input
          type="checkbox"
          className="task-item__checkbox"
          id={`task-complete-toggle-${task.id}`}
          checked={task.completed}
          onChange={handleCheckboxChange}
          aria-label={`Mark as complete: ${task.title}`}
          aria-checked={task.completed}
        />

        {/* Task Details */}
        <div className="task-item__details">
          <label
            htmlFor={`task-complete-toggle-${task.id}`}
            className="task-item__title-label"
          >
            <h3 className="task-item__title">{task.title}</h3>
          </label>

          {task.description && (
            <p className="task-item__description">{task.description}</p>
          )}

          {formattedDate && (
            <time className="task-item__date" dateTime={task.updatedAt.toString()}>
              Updated: {formattedDate}
            </time>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="task-item__actions">
        <button
          className="task-item__button task-item__button--edit"
          onClick={() => onEditTask(task.id)}
          id={`edit-task-${task.id}`}
          aria-label={`Edit task: ${task.title}`}
          title="Edit task"
        >
          ✎
        </button>
        <button
          className="task-item__button task-item__button--delete"
          onClick={() => onDeleteTask(task.id)}
          id={`delete-task-${task.id}`}
          aria-label={`Delete task: ${task.title}`}
          title="Delete task"
        >
          🗑
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
