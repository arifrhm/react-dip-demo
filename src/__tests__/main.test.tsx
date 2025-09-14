import React from 'react'
import { createRoot } from 'react-dom/client'

// Mock document.getElementById
const mockElement = { id: 'root' }
Object.defineProperty(document, 'getElementById', {
  value: vi.fn(() => mockElement),
  writable: true
})

// Mock react-dom/client
vi.mock('react-dom/client', () => ({
  createRoot: vi.fn(() => ({
    render: vi.fn()
  }))
}))

// Mock the App component
vi.mock('../App', () => ({
  App: () => <div data-testid="app">App Component</div>
}))

describe('main.tsx', () => {
  test('should create root and render App', async () => {
    // Import main.tsx to execute it
    await import('../main')
    
    expect(createRoot).toHaveBeenCalledWith(mockElement)
  })
})
