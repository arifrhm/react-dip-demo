import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { App } from '../App'

// Mock the TodoList component to avoid complex integration testing
vi.mock('../components/TodoList', () => ({
  TodoList: () => <div data-testid="todo-list">TodoList Component</div>
}))

describe('App', () => {
  test('should render app title', () => {
    render(<App />)
    
    expect(screen.getByText('Demo DIP: React + Vite')).toBeInTheDocument()
  })

  test('should render service toggle checkbox', () => {
    render(<App />)
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeInTheDocument()
    expect(screen.getByText('Use Mock Service (for testing)')).toBeInTheDocument()
  })

  test('should render TodoList component', () => {
    render(<App />)
    
    expect(screen.getByTestId('todo-list')).toBeInTheDocument()
  })

  test('should toggle between services when checkbox is clicked', async () => {
    render(<App />)
    
    const checkbox = screen.getByRole('checkbox')
    
    // Initially unchecked (using API service)
    expect(checkbox).not.toBeChecked()
    
    // Click to switch to mock service
    fireEvent.click(checkbox)
    
    await waitFor(() => {
      expect(checkbox).toBeChecked()
    })
    
    // Click again to switch back to API service
    fireEvent.click(checkbox)
    
    await waitFor(() => {
      expect(checkbox).not.toBeChecked()
    })
  })

  test('should maintain TodoList component when switching services', () => {
    render(<App />)
    
    const todoList = screen.getByTestId('todo-list')
    expect(todoList).toBeInTheDocument()
    
    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)
    
    // TodoList should still be present after service switch
    expect(todoList).toBeInTheDocument()
  })
})
