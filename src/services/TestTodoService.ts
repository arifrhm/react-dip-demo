import { ITodoService, Todo } from './ITodoService'

// Test service for demonstrating testing with DIP
export class TestTodoService implements ITodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Test todo 1', completed: false },
    { id: 2, title: 'Test todo 2', completed: true }
  ]

  async getTodos(): Promise<Todo[]> {
    return Promise.resolve([...this.todos])
  }

  async addTodo(title: string): Promise<Todo> {
    const newTodo: Todo = { 
      id: this.todos.length + 1, 
      title, 
      completed: false 
    }
    this.todos.push(newTodo)
    return Promise.resolve(newTodo)
  }

  async toggleTodo(id: number): Promise<Todo> {
    const todo = this.todos.find(t => t.id === id)
    if (!todo) {
      throw new Error(`Todo with id ${id} not found`)
    }
    todo.completed = !todo.completed
    return Promise.resolve(todo)
  }

  // Helper method for testing
  getTodosCount(): number {
    return this.todos.length
  }
}
