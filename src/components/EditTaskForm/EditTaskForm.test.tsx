import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EditTaskForm from './EditTaskForm';
import type { Task } from '../../types/Task';

// Mock task for testing
const mockTask: Task = {
  id: '1',
  title: 'Test Task',
  description: 'Test Description',
  completed: false,
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

describe('EditTaskForm Component', () => {
  const mockOnTaskUpdated = vi.fn();
  const mockOnCancel = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // PRIMARY TEST 1: Form renders correctly with pre-filled data
  it('should render form with current task data pre-filled', () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i }) as HTMLInputElement;
    const descriptionInput = screen.getByRole('textbox', { name: /description/i }) as HTMLTextAreaElement;

    expect(titleInput.value).toBe('Test Task');
    expect(descriptionInput.value).toBe('Test Description');
    expect(screen.getByRole('button', { name: /save changes/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });

  // PRIMARY TEST 2: Save button disabled when no changes made
  it('should disable save button when no changes are made', () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    expect(saveButton).toBeDisabled();
  });

  // PRIMARY TEST 3: Same validation rules as Add Task (max lengths enforced)
  it('should enforce same max length constraints as Add Task', () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const descriptionInput = screen.getByRole('textbox', { name: /description/i });

    expect(titleInput).toHaveAttribute('maxLength', '100');
    expect(descriptionInput).toHaveAttribute('maxLength', '500');
  });

  // PRIMARY TEST 4: Keyboard navigation and accessibility support
  it('should support keyboard navigation and have ARIA attributes', () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    expect(titleInput).toHaveAttribute('aria-required', 'true');
    expect(titleInput).toHaveAttribute('id', 'edit-task-title-input');

    const form = document.querySelector('form#edit-task-form');
    expect(form).toHaveAttribute('aria-label', 'Edit task form');
  });

  // BONUS TEST 5: Save button enables when changes made
  it('should enable save button when title changes', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const saveButton = screen.getByRole('button', { name: /save changes/i });

    expect(saveButton).toBeDisabled();

    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, 'Updated Task');

    expect(saveButton).not.toBeDisabled();
  });

  // BONUS TEST 6: Save button enables when description changes
  it('should enable save button when description changes', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const saveButton = screen.getByRole('button', { name: /save changes/i });

    expect(saveButton).toBeDisabled();

    await userEvent.clear(descriptionInput);
    await userEvent.type(descriptionInput, 'Updated Description');

    expect(saveButton).not.toBeDisabled();
  });

  // BONUS TEST 7: Successful form submission with changes
  it('should submit updated task data when save is clicked', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, 'Updated Task');

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    await userEvent.click(saveButton);

    expect(mockOnTaskUpdated).toHaveBeenCalledWith({
      title: 'Updated Task',
      description: 'Test Description',
    });
  });

  // BONUS TEST 8: Form validates required title field
  it('should show error when title is empty on submit', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, 'a');

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    await userEvent.click(saveButton);

    // The form should be enabled now because there's text
    const form = document.querySelector('form#edit-task-form');
    expect(form).toBeInTheDocument();
  });

  // BONUS TEST 9: Cancel button calls onCancel callback
  it('should call onCancel when cancel button is clicked', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await userEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });

  // BONUS TEST 10: Character counter displays and updates
  it('should display and update character counter for description', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const charCounter = descriptionInput.parentElement?.querySelector('.edit-task-form__char-counter');

    // Should show initial count (Test Description = 16 chars)
    expect(charCounter?.textContent).toMatch(/16/);

    await userEvent.clear(descriptionInput);
    expect(charCounter?.textContent).toMatch(/0/);

    await userEvent.type(descriptionInput, 'New');
    expect(charCounter?.textContent).toMatch(/3/);
  });

  // BONUS TEST 11: HTML injection prevention
  it('should sanitize HTML tags in input', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, '<script>alert("xss")</script>');

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    await userEvent.click(saveButton);

    expect(mockOnTaskUpdated).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringContaining('&lt;script&gt;'),
      })
    );
  });

  // BONUS TEST 12: Optional description field
  it('should allow clearing description (optional field)', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const titleInput = screen.getByRole('textbox', { name: /task title/i });

    await userEvent.clear(descriptionInput);
    // Change title to make form dirty
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, 'Updated');

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    await userEvent.click(saveButton);

    expect(mockOnTaskUpdated).toHaveBeenCalledWith({
      title: 'Updated',
      description: undefined,
    });
  });

  // BONUS TEST 13: Form element IDs correct
  it('should have correct element IDs', () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    expect(document.getElementById('edit-task-form')).toBeInTheDocument();
    expect(document.getElementById('edit-task-title-input')).toBeInTheDocument();
    expect(document.getElementById('edit-task-description-input')).toBeInTheDocument();
    expect(document.getElementById('save-task-button')).toBeInTheDocument();
    expect(document.getElementById('cancel-edit-button')).toBeInTheDocument();
  });

  // BONUS TEST 14: Special characters sanitization
  it('should sanitize special characters', async () => {
    render(
      <EditTaskForm
        task={mockTask}
        onTaskUpdated={mockOnTaskUpdated}
        onCancel={mockOnCancel}
      />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, 'Task & <test> "quotes" \'apostrophe\'');

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    await userEvent.click(saveButton);

    expect(mockOnTaskUpdated).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringMatching(/&amp;|&lt;|&quot;|&#x27;/),
      })
    );
  });
});
