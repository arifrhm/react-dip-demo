import React, { useState } from 'react'
import { ServiceProvider } from './context/ServiceContext'
import { TodoList } from './components/TodoList'
import { ApiTodoService } from './services/ApiTodoService'
import { MockTodoService } from './services/MockTodoService'

export const App: React.FC = () => {
  const apiService = new ApiTodoService()
  const mockService = new MockTodoService()

  const [useMock, setUseMock] = useState(false)

  return (
    <div style={{ padding: 20 }}>
      <h1>Demo DIP: React + Vite</h1>
      <label>
        <input type="checkbox" checked={useMock} onChange={e => setUseMock(e.target.checked)} />
        {' '}Use Mock Service (for testing)
      </label>

      <ServiceProvider service={useMock ? mockService : apiService}>
        <TodoList />
      </ServiceProvider>
    </div>
  )
}
