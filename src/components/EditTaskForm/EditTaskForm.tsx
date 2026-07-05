import React, { useState, useCallback, useEffect } from 'react';
import type { Task, UpdateTaskPayload } from '../../types/Task';
import './EditTaskForm.css';

interface EditTaskFormProps {
  task: Task;
  onTaskUpdated: (updatedTask: UpdateTaskPayload) => void;
  onCancel: () => void;
}

/**
 * EditTaskForm Component
 * Allows users to modify an existing task's title and description
 *
 * Features:
 * - Pre-filled with current task data
 * - Dirty state tracking (Save button disabled when no changes)
 * - Same validation rules as AddTaskForm
 * - HTML injection prevention via sanitization
 * - Escape key closes form
 * - Accessibility features (ARIA labels, keyboard navigation)
 * - Character counter for description
 */
const EditTaskForm: React.FC<EditTaskFormProps> = ({ task, onTaskUpdated, onCancel }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  // Track dirty state when user makes changes
  useEffect(() => {
    const hasChanges =
      title !== task.title || description !== (task.description || '');
    setIsDirty(hasChanges);
  }, [title, description, task]);

  // Handle Escape key to close form
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCancel();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Validate that title is not empty and within length limits
  const validateTitle = (value: string): string | undefined => {
    if (!value.trim()) {
      return 'Task title is required';
    }
    if (value.length > 100) {
      return 'Title must be 100 characters or less';
    }
    return undefined;
  };

  // Validate description length
  const validateDescription = (value: string): string | undefined => {
    if (value.length > 500) {
      return 'Description must be 500 characters or less';
    }
    return undefined;
  };

  // Sanitize input to prevent HTML injection
  const sanitizeInput = (input: string): string => {
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .substring(0, 500); // Fallback length limit
  };

  const handleTitleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setTitle(value);

      // Clear error if user corrects it
      if (errors.title && value.trim()) {
        setErrors((prev) => ({ ...prev, title: undefined }));
      }
    },
    [errors.title]
  );

  const handleDescriptionChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value.substring(0, 500); // Enforce max length
      setDescription(value);

      // Clear error if user corrects it
      if (errors.description && value.length <= 500) {
        setErrors((prev) => ({ ...prev, description: undefined }));
      }
    },
    [errors.description]
  );

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate form
    const titleError = validateTitle(title);
    const descriptionError = validateDescription(description);

    if (titleError || descriptionError) {
      setErrors({
        title: titleError,
        description: descriptionError,
      });
      return;
    }

    try {
      setIsLoading(true);

      // Sanitize inputs before submission
      const sanitizedTitle = sanitizeInput(title);
      const sanitizedDescription = sanitizeInput(description);

      // Create update payload
      const updates: UpdateTaskPayload = {
        title: sanitizedTitle,
        description: sanitizedDescription || undefined,
      };

      // Call callback to update task
      onTaskUpdated(updates);

      // Reset dirty state
      setErrors({});
    } catch (error) {
      console.error('Error updating task:', error);
      setErrors({
        title: 'Failed to update task. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    // Show warning if there are unsaved changes
    if (isDirty) {
      const confirmed = window.confirm(
        'You have unsaved changes. Are you sure you want to discard them?'
      );
      if (!confirmed) {
        return;
      }
    }
    onCancel();
  };

  return (
    <form
      id="edit-task-form"
      className="edit-task-form"
      onSubmit={handleSave}
      noValidate
      aria-label="Edit task form"
    >
      {/* Title field */}
      <div className="edit-task-form__field">
        <label htmlFor="edit-task-title-input" className="edit-task-form__label">
          Task Title <span className="edit-task-form__required">*</span>
        </label>
        <input
          id="edit-task-title-input"
          type="text"
          className={`edit-task-form__input ${
            errors.title ? 'edit-task-form__input--error' : ''
          }`}
          value={title}
          onChange={handleTitleChange}
          placeholder="Enter task title..."
          maxLength={100}
          aria-required="true"
          aria-label="Task title"
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <div
            id="title-error"
            className="edit-task-form__error"
            role="alert"
            aria-live="polite"
          >
            {errors.title}
          </div>
        )}
      </div>

      {/* Description field */}
      <div className="edit-task-form__field">
        <label htmlFor="edit-task-description-input" className="edit-task-form__label">
          Description
        </label>
        <textarea
          id="edit-task-description-input"
          className={`edit-task-form__textarea ${
            errors.description ? 'edit-task-form__textarea--error' : ''
          }`}
          value={description}
          onChange={handleDescriptionChange}
          placeholder="Add details (optional)"
          maxLength={500}
          aria-label="Task description"
          aria-describedby={
            errors.description ? 'description-error' : 'char-counter'
          }
        />
        {errors.description && (
          <div
            id="description-error"
            className="edit-task-form__error"
            role="alert"
            aria-live="polite"
          >
            {errors.description}
          </div>
        )}
        <div
          id="char-counter"
          className="edit-task-form__char-counter"
          aria-live="polite"
          aria-atomic="true"
        >
          {description.length}/500
        </div>
      </div>

      {/* Loading state message */}
      {isLoading && (
        <div className="edit-task-form__loading">
          <div className="edit-task-form__spinner"></div>
          <span>Saving...</span>
        </div>
      )}

      {/* Action buttons */}
      <div className="edit-task-form__actions">
        <button
          id="save-task-button"
          type="submit"
          className="edit-task-form__button edit-task-form__button--primary"
          disabled={!isDirty || isLoading}
          aria-label="Save changes to task"
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </button>
        <button
          id="cancel-edit-button"
          type="button"
          className="edit-task-form__button edit-task-form__button--secondary"
          onClick={handleCancel}
          disabled={isLoading}
          aria-label="Cancel editing"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditTaskForm;
