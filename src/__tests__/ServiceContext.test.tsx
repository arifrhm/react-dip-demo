import React from 'react'
import { render, screen } from '@testing-library/react'
import { ServiceProvider, useTodoService } from '../context/ServiceContext'
import { MockTodoService } from '../services/MockTodoService'

// Test component that uses the context
const TestComponent = () => {
  const service = useTodoService()
  return <div data-testid="service-available">{service ? 'Service available' : 'No service'}</div>
}

// Test component that should throw error when used outside provider
const TestComponentWithoutProvider = () => {
  try {
    useTodoService()
    return <div data-testid="no-error">No error</div>
  } catch (error) {
    return <div data-testid="error">Error caught</div>
  }
}

describe('ServiceContext', () => {
  test('should provide service to children', () => {
    const mockService = new MockTodoService()
    
    render(
      <ServiceProvider service={mockService}>
        <TestComponent />
      </ServiceProvider>
    )
    
    expect(screen.getByTestId('service-available')).toHaveTextContent('Service available')
  })

  test('should throw error when useTodoService is used outside provider', () => {
    render(<TestComponentWithoutProvider />)
    
    expect(screen.getByTestId('error')).toHaveTextContent('Error caught')
  })

  test('should accept different service implementations', () => {
    const mockService1 = new MockTodoService()
    const mockService2 = new MockTodoService()
    
    const { rerender } = render(
      <ServiceProvider service={mockService1}>
        <TestComponent />
      </ServiceProvider>
    )
    
    expect(screen.getByTestId('service-available')).toHaveTextContent('Service available')
    
    // Rerender with different service
    rerender(
      <ServiceProvider service={mockService2}>
        <TestComponent />
      </ServiceProvider>
    )
    
    expect(screen.getByTestId('service-available')).toHaveTextContent('Service available')
  })
})
