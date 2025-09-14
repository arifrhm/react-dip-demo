import { MockTodoService } from '../services/MockTodoService'

describe('MockTodoService', () => {
  let service: MockTodoService

  beforeEach(() => {
    service = new MockTodoService()
  })

  test('should get all todos', async () => {
    const todos = await service.getTodos()
    expect(todos).toHaveLength(2)
    expect(todos[0].title).toBe('Mock: write tests')
    expect(todos[0].completed).toBe(true)
    expect(todos[1].title).toBe('Mock: document DIP')
    expect(todos[1].completed).toBe(false)
  })

  test('should add new todo', async () => {
    const newTodo = await service.addTodo('New mock todo')
    expect(newTodo.title).toBe('New mock todo')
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

  test('should return immediately without delay', async () => {
    const startTime = Date.now()
    await service.getTodos()
    const endTime = Date.now()
    
    // Should be very fast (no network delay)
    expect(endTime - startTime).toBeLessThan(50)
  })
})
