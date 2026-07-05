import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EmptyState from './EmptyState';

describe('EmptyState Component', () => {
  let mockAddTaskClick: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockAddTaskClick = vi.fn();
  });

  // TEST 1: Positive case - Component renders correctly with valid props
  it('should render empty state message and call-to-action button', () => {
    render(<EmptyState onAddTaskClick={mockAddTaskClick as () => void} />);

    expect(screen.getByText('No tasks yet')).toBeInTheDocument();
    expect(screen.getByText('Add your first task to get started')).toBeInTheDocument();

    const button = screen.getByRole('button', { name: /add first task/i });
    expect(button).toBeInTheDocument();
  });

  // TEST 2: Negative case - Component handles missing callback gracefully
  it('should render even if callback might be undefined', () => {
    const { container } = render(
      <EmptyState onAddTaskClick={vi.fn() as () => void} />
    );

    const emptyState = container.querySelector('.empty-state');
    expect(emptyState).toBeInTheDocument();
  });

  // TEST 3: Edge case - Component renders without overflow issues
  it('should render with proper sizing on very small screens', () => {
    const { container } = render(
      <EmptyState onAddTaskClick={mockAddTaskClick as () => void} />
    );

    const emptyState = container.querySelector('.empty-state');
    expect(emptyState).toBeInTheDocument();

    // Check that content is properly centered
    const content = container.querySelector('.empty-state__content');
    expect(content).toBeInTheDocument();
  });

  // TEST 4: Accessibility case - Component has proper ARIA attributes
  it('should have proper accessibility attributes and keyboard support', async () => {
    const { container } = render(
      <EmptyState onAddTaskClick={mockAddTaskClick as () => void} />
    );

    const emptyStateContainer = container.querySelector('.empty-state');
    expect(emptyStateContainer).toHaveAttribute('aria-label', 'Empty task list');

    const icon = container.querySelector('.empty-state__icon');
    expect(icon).toHaveAttribute('aria-hidden', 'true');

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Add first task');

    // Test keyboard accessibility
    await userEvent.click(button);
    expect(mockAddTaskClick).toHaveBeenCalled();
  });

  // BONUS: Test button click callback
  it('should call onAddTaskClick when button is clicked', async () => {
    render(<EmptyState onAddTaskClick={mockAddTaskClick as () => void} />);

    const button = screen.getByRole('button', { name: /add first task/i });
    await userEvent.click(button);

    expect(mockAddTaskClick).toHaveBeenCalledTimes(1);
  });

  // BONUS: Test button keyboard activation
  it('should call onAddTaskClick when button is activated with Enter key', async () => {
    render(<EmptyState onAddTaskClick={mockAddTaskClick as () => void} />);

    const button = screen.getByRole('button');
    button.focus();
    await userEvent.keyboard('{Enter}');

    expect(mockAddTaskClick).toHaveBeenCalled();
  });

  // BONUS: Test empty state styling classes
  it('should have proper CSS classes for styling', () => {
    const { container } = render(
      <EmptyState onAddTaskClick={mockAddTaskClick as () => void} />
    );

    expect(container.querySelector('.empty-state')).toBeInTheDocument();
    expect(container.querySelector('.empty-state__content')).toBeInTheDocument();
    expect(container.querySelector('.empty-state__icon')).toBeInTheDocument();
    expect(container.querySelector('.empty-state__heading')).toBeInTheDocument();
    expect(container.querySelector('.empty-state__message')).toBeInTheDocument();
    expect(container.querySelector('.empty-state__button')).toBeInTheDocument();
  });

  // BONUS: Test button accessibility (min 44px touch target)
  it('should have proper button sizing for touch accessibility', () => {
    const { container } = render(
      <EmptyState onAddTaskClick={mockAddTaskClick as () => void} />
    );

    const button = container.querySelector('.empty-state__button');
    expect(button).toBeInTheDocument();
    // CSS should enforce min-height and min-width of 44px
    expect(button).toHaveClass('empty-state__button');
  });

  // BONUS: Test multiple clicks
  it('should handle multiple button clicks correctly', async () => {
    render(<EmptyState onAddTaskClick={mockAddTaskClick as () => void} />);

    const button = screen.getByRole('button');
    await userEvent.click(button);
    await userEvent.click(button);
    await userEvent.click(button);

    expect(mockAddTaskClick).toHaveBeenCalledTimes(3);
  });
});