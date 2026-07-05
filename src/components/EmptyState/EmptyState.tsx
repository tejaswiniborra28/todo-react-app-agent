import React from 'react';
import './EmptyState.css';

interface EmptyStateProps {
  onAddTaskClick: () => void;
}

/**
 * EmptyState Component
 * Displays when there are no tasks in the list with a call-to-action
 * 
 * Accessibility Features:
 * - aria-label for screen readers
 * - Clear messaging for all users
 * - Accessible button for adding tasks
 */
export const EmptyState: React.FC<EmptyStateProps> = ({ onAddTaskClick }) => {
  return (
    <div className="empty-state" aria-label="Empty task list">
      <div className="empty-state__content">
        <div className="empty-state__icon" aria-hidden="true">
          📝
        </div>
        <h2 className="empty-state__heading">No tasks yet</h2>
        <p className="empty-state__message">
          Add your first task to get started
        </p>
        <button
          className="empty-state__button"
          onClick={onAddTaskClick}
          aria-label="Add first task"
        >
          Add Your First Task
        </button>
      </div>
    </div>
  );
};

export default EmptyState;
