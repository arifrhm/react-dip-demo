import { ApiTodoService } from '../services/ApiTodoService'

describe('ApiTodoService', () => {
  let service: ApiTodoService

  beforeEach(() => {
    service = new ApiTodoService()
  })

  test('should get all todos', async () => {
    const todos = await service.getTodos()
    expect(todos).toHaveLength(2)
    expect(todos[0].title).toBe('Learn DIP')
    expect(todos[1].title).toBe('Implement in React + Vite')
  })

  test('should add new todo', async () => {
    const newTodo = await service.addTodo('New API todo')
    expect(newTodo.title).toBe('New API todo')
    expect(newTodo.completed).toBe(false)
    expect(newTodo.id).toBeGreaterThan(0)
  })

  test('should toggle todo completion', async () => {
    const todos = await service.getTodos()
    const firstTodo = todos[0]
    const originalCompleted = firstTodo.completed
    
    const toggledTodo = await service.toggleTodo(firstTodo.id)
    expect(toggledTodo.completed).toBe(!originalCompleted)
  })

  test('should simulate network delay', async () => {
    const startTime = Date.now()
    await service.getTodos()
    const endTime = Date.now()
    
    // Should take at least 300ms due to simulated network delay
    expect(endTime - startTime).toBeGreaterThanOrEqual(250)
  })
})
