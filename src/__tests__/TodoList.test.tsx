import React from 'react'
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import { TodoList } from '../components/TodoList'
import { ServiceProvider } from '../context/ServiceContext'
import { MockTodoService } from '../services/MockTodoService'

// Mock the service
const mockService = {
  getTodos: vi.fn(),
  addTodo: vi.fn(),
  toggleTodo: vi.fn()
}

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ServiceProvider service={mockService as any}>
    {children}
  </ServiceProvider>
)

describe('TodoList', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockService.getTodos.mockResolvedValue([
      { id: 1, title: 'Test todo 1', completed: false },
      { id: 2, title: 'Test todo 2', completed: true }
    ])
  })

  test('should render todo list', async () => {
    await act(async () => {
      render(
        <TestWrapper>
          <TodoList />
        </TestWrapper>
      )
    })
    
    expect(screen.getByText('Todo List')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Add todo')).toBeInTheDocument()
    expect(screen.getByText('Add')).toBeInTheDocument()
  })

  test('should load and display todos', async () => {
    await act(async () => {
      render(
        <TestWrapper>
          <TodoList />
        </TestWrapper>
      )
    })
    
    await waitFor(() => {
      expect(screen.getByText('Test todo 1')).toBeInTheDocument()
      expect(screen.getByText('Test todo 2')).toBeInTheDocument()
    })
    
    expect(mockService.getTodos).toHaveBeenCalledTimes(1)
  })

  test('should add new todo', async () => {
    const newTodo = { id: 3, title: 'New todo', completed: false }
    mockService.addTodo.mockResolvedValue(newTodo)
    
    await act(async () => {
      render(
        <TestWrapper>
          <TodoList />
        </TestWrapper>
      )
    })
    
    const input = screen.getByPlaceholderText('Add todo')
    const button = screen.getByText('Add')
    
    await act(async () => {
      fireEvent.change(input, { target: { value: 'New todo' } })
      fireEvent.click(button)
    })
    
    await waitFor(() => {
      expect(mockService.addTodo).toHaveBeenCalledWith('New todo')
    })
  })

  test('should not add empty todo', async () => {
    await act(async () => {
      render(
        <TestWrapper>
          <TodoList />
        </TestWrapper>
      )
    })
    
    const button = screen.getByText('Add')
    await act(async () => {
      fireEvent.click(button)
    })
    
    expect(mockService.addTodo).not.toHaveBeenCalled()
  })

  test('should toggle todo completion', async () => {
    const toggledTodo = { id: 1, title: 'Test todo 1', completed: true }
    mockService.toggleTodo.mockResolvedValue(toggledTodo)
    
    await act(async () => {
      render(
        <TestWrapper>
          <TodoList />
        </TestWrapper>
      )
    })
    
    await waitFor(() => {
      expect(screen.getByText('Test todo 1')).toBeInTheDocument()
    })
    
    const checkbox = screen.getAllByRole('checkbox')[0]
    await act(async () => {
      fireEvent.click(checkbox)
    })
    
    await waitFor(() => {
      expect(mockService.toggleTodo).toHaveBeenCalledWith(1)
    })
  })

  test('should clear input after adding todo', async () => {
    const newTodo = { id: 3, title: 'New todo', completed: false }
    mockService.addTodo.mockResolvedValue(newTodo)
    
    await act(async () => {
      render(
        <TestWrapper>
          <TodoList />
        </TestWrapper>
      )
    })
    
    const input = screen.getByPlaceholderText('Add todo')
    const button = screen.getByText('Add')
    
    await act(async () => {
      fireEvent.change(input, { target: { value: 'New todo' } })
      fireEvent.click(button)
    })
    
    await waitFor(() => {
      expect(input).toHaveValue('')
    })
  })
})
