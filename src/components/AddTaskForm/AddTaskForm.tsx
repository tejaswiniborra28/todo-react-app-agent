import React, { useState, useCallback } from 'react';
import type { NewTask } from '../../types/Task';
import './AddTaskForm.css';

interface AddTaskFormProps {
  onTaskAdded: (task: NewTask) => void;
  onCancel?: () => void;
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({ onTaskAdded, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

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

  const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTitle(value);

    // Clear error if user corrects it
    setErrors((prev) => {
      if (prev.title && value.trim()) {
        return { ...prev, title: undefined };
      }
      return prev;
    });
  }, []);

  const handleDescriptionChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value.substring(0, 500); // Enforce max length
    setDescription(value);

    // Clear error if user corrects it
    setErrors((prev) => {
      if (prev.description && value.length <= 500) {
        return { ...prev, description: undefined };
      }
      return prev;
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

      // Create new task object
      const newTask: NewTask = {
        title: sanitizedTitle,
        description: sanitizedDescription || undefined,
      };

      // Call callback to add task
      onTaskAdded(newTask);

      // Reset form
      setTitle('');
      setDescription('');
      setErrors({});
    } catch (error) {
      console.error('Error adding task:', error);
      setErrors({
        title: 'Failed to add task. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    // Reset form
    setTitle('');
    setDescription('');
    setErrors({});
  };

  return (
    <form
      id="add-task-form"
      className="add-task-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Add new task form"
    >
      {/* Title field */}
      <div className="add-task-form__field">
        <label htmlFor="task-title-input" className="add-task-form__label">
          Task Title <span className="add-task-form__required" aria-label="required">*</span>
        </label>
        <input
          id="task-title-input"
          type="text"
          className={`add-task-form__input ${errors.title ? 'add-task-form__input--error' : ''}`}
          placeholder="Enter task title..."
          value={title}
          onChange={handleTitleChange}
          maxLength={100}
          required
          aria-required="true"
          aria-describedby={errors.title ? 'title-error' : undefined}
          disabled={isLoading}
        />
        {errors.title && (
          <div
            id="title-error"
            className="add-task-form__error"
            role="alert"
            aria-live="polite"
          >
            {errors.title}
          </div>
        )}
      </div>

      {/* Description field */}
      <div className="add-task-form__field">
        <div className="add-task-form__description-header">
          <label htmlFor="task-description-input" className="add-task-form__label">
            Description
          </label>
          <span className="add-task-form__char-counter" aria-live="polite">
            {description.length}/500
          </span>
        </div>
        <textarea
          id="task-description-input"
          className={`add-task-form__textarea ${errors.description ? 'add-task-form__textarea--error' : ''}`}
          placeholder="Add details (optional)"
          value={description}
          onChange={handleDescriptionChange}
          maxLength={500}
          rows={4}
          aria-describedby={errors.description ? 'description-error' : undefined}
          disabled={isLoading}
        />
        {errors.description && (
          <div
            id="description-error"
            className="add-task-form__error"
            role="alert"
            aria-live="polite"
          >
            {errors.description}
          </div>
        )}
      </div>

      {/* Form actions */}
      <div className="add-task-form__actions">
        <button
          type="submit"
          id="add-task-button"
          className="add-task-form__submit"
          disabled={!title.trim() || isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <span className="add-task-form__spinner" aria-hidden="true"></span>
              Adding...
            </>
          ) : (
            'Add Task'
          )}
        </button>

        {onCancel && (
          <button
            type="button"
            id="cancel-task-button"
            className="add-task-form__cancel"
            onClick={handleCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default AddTaskForm;
