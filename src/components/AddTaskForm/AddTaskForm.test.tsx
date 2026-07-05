import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTaskForm from './AddTaskForm';

describe('AddTaskForm Component', () => {
  const mockOnTaskAdded = vi.fn();
  const mockOnCancel = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // TEST 1: Positive case - Form renders correctly with all fields
  it('should render form with title and description fields', () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} onCancel={mockOnCancel} />
    );

    const form = screen.getByRole('form', { name: /add new task form/i });
    expect(form).toBeInTheDocument();
    expect(form).toHaveAttribute('id', 'add-task-form');

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    expect(titleInput).toBeInTheDocument();
    expect(descriptionInput).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toBeDisabled();
  });

  // TEST 2: Negative case - Form disables submit button when title is empty
  it('should disable submit button when title is empty', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    expect(submitButton).toBeDisabled();
    expect((titleInput as HTMLInputElement).value).toBe('');
    expect(mockOnTaskAdded).not.toHaveBeenCalled();
  });

  // TEST 3: Edge case - Form handles max length attributes correctly
  it('should enforce max length constraints on input fields', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const descriptionInput = screen.getByRole('textbox', { name: /description/i });

    // Check maxLength attributes
    expect(titleInput).toHaveAttribute('maxLength', '100');
    expect(descriptionInput).toHaveAttribute('maxLength', '500');
  });

  // TEST 4: Accessibility case - Form has proper ARIA attributes and keyboard support
  it('should have proper ARIA labels and keyboard navigation support', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });

    // Check ARIA attributes
    expect(titleInput).toHaveAttribute('aria-required', 'true');
    expect(titleInput).toHaveAttribute('id', 'task-title-input');

    // Test keyboard navigation (Tab)
    titleInput.focus();
    expect(titleInput).toHaveFocus();
  });

  // BONUS: Test successful form submission
  it('should submit form with valid title and description', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    await userEvent.type(titleInput, 'Buy groceries');
    await userEvent.type(descriptionInput, 'Milk, eggs, bread');
    await userEvent.click(submitButton);

    expect(mockOnTaskAdded).toHaveBeenCalledWith({
      title: 'Buy groceries',
      description: 'Milk, eggs, bread',
    });
  });

  // BONUS: Test form resets after successful submission
  it('should clear form fields after successful submission', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    await userEvent.type(titleInput, 'Test Task');
    await userEvent.type(descriptionInput, 'Test Description');
    await userEvent.click(submitButton);

    expect((titleInput as HTMLInputElement).value).toBe('');
    expect((descriptionInput as HTMLTextAreaElement).value).toBe('');
  });

  // BONUS: Test character counter for description
  it('should display and update character counter for description field', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const charCounter = descriptionInput.parentElement?.querySelector('.add-task-form__char-counter');

    // Check counter exists and shows initial count
    expect(charCounter).toBeInTheDocument();
    expect(charCounter).toHaveAttribute('aria-live', 'polite');

    // Type into description and verify counter updates
    await userEvent.type(descriptionInput, 'Test');
    expect(charCounter?.textContent).toMatch(/4/);

    await userEvent.type(descriptionInput, ' message');
    expect(charCounter?.textContent).toMatch(/12/); // 4 + 8 (space + 7 letters)
  });

  // BONUS: Test cancel button functionality
  it('should call onCancel when cancel button is clicked', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} onCancel={mockOnCancel} />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await userEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });

  // BONUS: Test submit button enabled when title is entered
  it('should enable submit button when title is entered', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    expect(submitButton).toBeDisabled();

    await userEvent.type(titleInput, 'New Task');
    expect(submitButton).not.toBeDisabled();
  });

  // BONUS: Test form sanitizes HTML tags
  it('should sanitize HTML tags from input during submission', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    await userEvent.type(titleInput, '<script>alert("XSS")</script>');
    await userEvent.click(submitButton);

    expect(mockOnTaskAdded).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringContaining('&lt;script&gt;'),
      })
    );
  });

  // BONUS: Test form with only title (no description)
  it('should accept form submission with title only', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    await userEvent.type(titleInput, 'Important Task');
    await userEvent.click(submitButton);

    expect(mockOnTaskAdded).toHaveBeenCalledWith({
      title: 'Important Task',
      description: undefined,
    });
  });

  // BONUS: Test form elements have correct IDs
  it('should have correct IDs for all form elements', () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    expect(screen.getByRole('form')).toHaveAttribute('id', 'add-task-form');
    expect(screen.getByRole('textbox', { name: /task title/i })).toHaveAttribute(
      'id',
      'task-title-input'
    );
    expect(screen.getByRole('textbox', { name: /description/i })).toHaveAttribute(
      'id',
      'task-description-input'
    );
    expect(screen.getByRole('button', { name: /add task/i })).toHaveAttribute(
      'id',
      'add-task-button'
    );
  });

  // BONUS: Test character counter updates as user types
  it('should update character counter as user types in description', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const descriptionInput = screen.getByRole('textbox', { name: /description/i });
    const charCounter = descriptionInput.parentElement?.querySelector('.add-task-form__char-counter');

    // Initial state
    expect(charCounter?.textContent).toMatch(/0/);

    await userEvent.type(descriptionInput, 'Test');
    expect(charCounter?.textContent).toMatch(/4/);

    await userEvent.type(descriptionInput, ' message');
    expect(charCounter?.textContent).toMatch(/12/); // 4 + 8 (space + 7 letters)
  });

  // BONUS: Test form submission with special characters
  it('should handle special characters in form submission', async () => {
    render(
      <AddTaskForm onTaskAdded={mockOnTaskAdded} />
    );

    const titleInput = screen.getByRole('textbox', { name: /task title/i });
    const submitButton = screen.getByRole('button', { name: /add task/i });

    await userEvent.type(titleInput, 'Task with & < > " characters');
    await userEvent.click(submitButton);

    expect(mockOnTaskAdded).toHaveBeenCalled();
    const callArgs = mockOnTaskAdded.mock.calls[0][0];
    expect(callArgs.title).toContain('&amp;');
    expect(callArgs.title).toContain('&lt;');
    expect(callArgs.title).toContain('&gt;');
  });
});
