import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskList from './TaskList';
import type { Task } from '../../types/Task';

describe('TaskList Component', () => {
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Buy groceries',
      description: 'Milk, eggs, bread',
      completed: false,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      title: 'Complete project',
      description: '',
      completed: true,
      createdAt: new Date('2024-01-02'),
      updatedAt: new Date('2024-01-02'),
    },
  ];

  const mockHandlers = {
    onEditTask: vi.fn(),
    onDeleteTask: vi.fn(),
    onToggleComplete: vi.fn(),
    onAddTaskClick: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // TEST 1: Positive case - Component renders correctly with valid props
  it('should render all tasks in a vertical list format', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    const taskList = screen.getByRole('list', { name: /task list/i });
    expect(taskList).toBeInTheDocument();
    expect(taskList).toHaveAttribute('id', 'task-list');

    const taskItems = screen.getAllByRole('listitem');
    expect(taskItems).toHaveLength(2);

    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
    expect(screen.getByText('Complete project')).toBeInTheDocument();
  });

  // TEST 2: Negative case - Component handles empty props gracefully
  it('should display empty state when no tasks exist', () => {
    render(
      <TaskList
        tasks={[]}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    expect(screen.getByText('No tasks yet')).toBeInTheDocument();
    expect(screen.getByText('Add your first task to get started')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add first task/i })).toBeInTheDocument();
  });

  // TEST 3: Edge case - Component handles special characters and long text
  it('should handle tasks with special characters and long descriptions', () => {
    const tasksWithSpecialChars: Task[] = [
      {
        id: '3',
        title: 'Task with <html> & special "chars"',
        description: 'A'.repeat(200),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    render(
      <TaskList
        tasks={tasksWithSpecialChars}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    const titleElement = screen.getByText('Task with <html> & special "chars"');
    expect(titleElement).toBeInTheDocument();

    const descriptionElement = screen.getByText('A'.repeat(200));
    expect(descriptionElement).toBeInTheDocument();
  });

  // TEST 4: Accessibility case - Component supports keyboard navigation and screen readers
  it('should have proper ARIA labels and keyboard navigation support', async () => {
    const { container } = render(
      <TaskList
        tasks={mockTasks}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    const taskList = screen.getByRole('list');
    expect(taskList).toHaveAttribute('aria-label');

    const taskItems = screen.getAllByRole('listitem');
    taskItems.forEach((item) => {
      expect(item).toHaveAttribute('role', 'listitem');
    });

    const statsElement = container.querySelector('.task-list__stats');
    expect(statsElement).toHaveTextContent('1 of 2 completed');

    const srOnlyElement = container.querySelector('.sr-only');
    expect(srOnlyElement).toHaveAttribute('aria-live', 'polite');
    expect(srOnlyElement).toHaveAttribute('aria-atomic', 'true');
  });

  // BONUS: Test that buttons trigger callbacks
  it('should call callback handlers when edit/delete buttons are clicked', async () => {
    render(
      <TaskList
        tasks={mockTasks}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    const editButtons = screen.getAllByLabelText(/edit task/i);
    const deleteButtons = screen.getAllByLabelText(/delete task/i);

    await userEvent.click(editButtons[0]);
    expect(mockHandlers.onEditTask).toHaveBeenCalledWith('1');

    await userEvent.click(deleteButtons[0]);
    expect(mockHandlers.onDeleteTask).toHaveBeenCalledWith('1');
  });

  // BONUS: Test toggle complete functionality
  it('should call onToggleComplete when checkbox is clicked', async () => {
    render(
      <TaskList
        tasks={mockTasks}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    const checkboxes = screen.getAllByRole('checkbox');
    await userEvent.click(checkboxes[0]);

    expect(mockHandlers.onToggleComplete).toHaveBeenCalledWith('1');
  });

  // BONUS: Test empty state button
  it('should call onAddTaskClick when empty state button is clicked', async () => {
    const mockAddClick = vi.fn();
    render(
      <TaskList
        tasks={[]}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockAddClick as () => void}
      />
    );

    const addButton = screen.getByRole('button', { name: /add first task/i });
    await userEvent.click(addButton);

    expect(mockAddClick).toHaveBeenCalled();
  });

  // BONUS: Test responsive layout indicators
  it('should display task list container with proper ID', () => {
    const { container } = render(
      <TaskList
        tasks={mockTasks}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    const taskListContainer = container.querySelector('#task-list-container');
    expect(taskListContainer).toBeInTheDocument();
  });

  // BONUS: Test completed task styling
  it('should mark completed tasks visually different', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onEditTask={mockHandlers.onEditTask as (taskId: string) => void}
        onDeleteTask={mockHandlers.onDeleteTask as (taskId: string) => void}
        onToggleComplete={mockHandlers.onToggleComplete as (taskId: string) => void}
        onAddTaskClick={mockHandlers.onAddTaskClick as () => void}
      />
    );

    const completedCheckbox = screen.getByLabelText('Mark as complete: Complete project');
    expect(completedCheckbox).toBeChecked();
  });
});
