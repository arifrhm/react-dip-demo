import { TestTodoService } from '../services/TestTodoService'

// Simple test example to demonstrate the benefits of DIP
describe('TestTodoService', () => {
  let service: TestTodoService

  beforeEach(() => {
    service = new TestTodoService()
  })

  test('should get all todos', async () => {
    const todos = await service.getTodos()
    expect(todos).toHaveLength(2)
    expect(todos[0].title).toBe('Test todo 1')
  })

  test('should add new todo', async () => {
    const newTodo = await service.addTodo('New test todo')
    expect(newTodo.title).toBe('New test todo')
    expect(newTodo.completed).toBe(false)
    expect(service.getTodosCount()).toBe(3)
  })

  test('should toggle todo completion', async () => {
    const todo = await service.toggleTodo(1)
    expect(todo.completed).toBe(true)
    
    const todos = await service.getTodos()
    const toggledTodo = todos.find(t => t.id === 1)
    expect(toggledTodo?.completed).toBe(true)
  })

  test('should throw error when toggling non-existent todo', async () => {
    await expect(service.toggleTodo(999)).rejects.toThrow('Todo with id 999 not found')
  })
})

// Example test to show how DIP makes testing easier
// We can easily swap services without changing UI components
