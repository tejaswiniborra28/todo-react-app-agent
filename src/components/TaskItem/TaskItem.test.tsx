import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskItem from './TaskItem';
import type { Task } from '../../types/Task';

describe('TaskItem Component', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Buy groceries',
    description: 'Milk, eggs, bread',
    completed: false,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  };

  const mockHandlers = {
    onEditTask: vi.fn(),
    onDeleteTask: vi.fn(),
    onToggleComplete: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // TEST 1: Positive case - Component renders correctly with valid task data
  it('should render task with all details correctly displayed', () => {
    render(
      <TaskItem
        task={mockTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
    expect(screen.getByText('Milk, eggs, bread')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit task: Buy groceries')).toBeInTheDocument();
    expect(screen.getByLabelText('Delete task: Buy groceries')).toBeInTheDocument();
  });

  // TEST 2: Negative case - Component handles missing description
  it('should render task without description', () => {
    const taskNoDesc = { ...mockTask, description: '' };
    render(
      <TaskItem
        task={taskNoDesc}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
    expect(screen.queryByText('Milk, eggs, bread')).not.toBeInTheDocument();
  });

  // TEST 3: Edge case - Component handles very long task title
  it('should handle task with very long title and description', () => {
    const longTask: Task = {
      ...mockTask,
      title: 'A'.repeat(100),
      description: 'B'.repeat(200),
    };

    render(
      <TaskItem
        task={longTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    expect(screen.getByText('A'.repeat(100))).toBeInTheDocument();
    expect(screen.getByText('B'.repeat(200))).toBeInTheDocument();
  });

  // TEST 4: Accessibility case - Component supports keyboard interaction
  it('should support space key for checkbox and have proper ARIA labels', async () => {
    const { container } = render(
      <TaskItem
        task={mockTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-label', 'Mark as complete: Buy groceries');

    const taskItem = container.querySelector('.task-item');
    fireEvent.keyDown(taskItem!, { key: ' ' });

    expect(mockHandlers.onToggleComplete).toHaveBeenCalledWith('1');
  });

  // BONUS: Test checkbox toggle functionality
  it('should call onToggleComplete when checkbox is clicked', async () => {
    render(
      <TaskItem
        task={mockTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    const checkbox = screen.getByRole('checkbox');
    await userEvent.click(checkbox);

    expect(mockHandlers.onToggleComplete).toHaveBeenCalledWith('1');
  });

  // BONUS: Test edit button click
  it('should call onEditTask when edit button is clicked', async () => {
    render(
      <TaskItem
        task={mockTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    const editButton = screen.getByLabelText('Edit task: Buy groceries');
    await userEvent.click(editButton);

    expect(mockHandlers.onEditTask).toHaveBeenCalledWith('1');
  });

  // BONUS: Test delete button click
  it('should call onDeleteTask when delete button is clicked', async () => {
    render(
      <TaskItem
        task={mockTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    const deleteButton = screen.getByLabelText('Delete task: Buy groceries');
    await userEvent.click(deleteButton);

    expect(mockHandlers.onDeleteTask).toHaveBeenCalledWith('1');
  });

  // BONUS: Test completed task styling
  it('should display strikethrough for completed tasks', () => {
    const completedTask = {
      ...mockTask,
      completed: true,
    };

    const { container } = render(
      <TaskItem
        task={completedTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();

    const taskItem = container.querySelector('.task-item');
    expect(taskItem).toHaveClass('task-item--completed');
  });

  // BONUS: Test date formatting
  it('should display formatted update date', () => {
    render(
      <TaskItem
        task={mockTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    expect(screen.getByText(/Updated: Jan 5, 2024/)).toBeInTheDocument();
  });

  // BONUS: Test delete key functionality
  it('should call onDeleteTask when Delete key is pressed', async () => {
    const { container } = render(
      <TaskItem
        task={mockTask}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
      />
    );

    const listItem = container.querySelector('.task-item');
    fireEvent.keyDown(listItem!, { key: 'Delete' });

    expect(mockHandlers.onDeleteTask).toHaveBeenCalledWith('1');
  });
});
