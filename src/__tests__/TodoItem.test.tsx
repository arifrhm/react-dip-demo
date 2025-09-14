import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { TodoItem } from '../components/TodoItem'
import { Todo } from '../services/ITodoService'

describe('TodoItem', () => {
  const mockTodo: Todo = {
    id: 1,
    title: 'Test todo',
    completed: false
  }

  const mockOnToggle = vi.fn()

  beforeEach(() => {
    mockOnToggle.mockClear()
  })

  test('should render todo title', () => {
    render(<TodoItem todo={mockTodo} onToggle={mockOnToggle} />)
    
    expect(screen.getByText('Test todo')).toBeInTheDocument()
  })

  test('should render unchecked checkbox for incomplete todo', () => {
    render(<TodoItem todo={mockTodo} onToggle={mockOnToggle} />)
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
  })

  test('should render checked checkbox for completed todo', () => {
    const completedTodo = { ...mockTodo, completed: true }
    render(<TodoItem todo={completedTodo} onToggle={mockOnToggle} />)
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeChecked()
  })

  test('should apply strikethrough style for completed todo', () => {
    const completedTodo = { ...mockTodo, completed: true }
    render(<TodoItem todo={completedTodo} onToggle={mockOnToggle} />)
    
    const listItem = screen.getByRole('listitem')
    expect(listItem).toHaveStyle('text-decoration: line-through')
  })

  test('should call onToggle when checkbox is clicked', () => {
    render(<TodoItem todo={mockTodo} onToggle={mockOnToggle} />)
    
    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)
    
    expect(mockOnToggle).toHaveBeenCalledWith(1)
  })

  test('should call onToggle with correct id', () => {
    const todoWithDifferentId = { ...mockTodo, id: 42 }
    render(<TodoItem todo={todoWithDifferentId} onToggle={mockOnToggle} />)
    
    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)
    
    expect(mockOnToggle).toHaveBeenCalledWith(42)
  })
})
