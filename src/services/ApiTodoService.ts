import { ITodoService, Todo } from './ITodoService'

// Example "low-level" implementation that would normally call a real backend.
// For demo purposes, we simulate network fetch with delay.
export class ApiTodoService implements ITodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Learn DIP', completed: false },
    { id: 2, title: 'Implement in React + Vite', completed: false }
  ]

  private async simulateNetwork<T>(result: T, ms = 300) {
    return new Promise<T>(res => setTimeout(() => res(result), ms))
  }

  async getTodos(): Promise<Todo[]> {
    return this.simulateNetwork([...this.todos])
  }

  async addTodo(title: string): Promise<Todo> {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false
    }
    this.todos.push(newTodo)
    return this.simulateNetwork(newTodo)
  }

  async toggleTodo(id: number): Promise<Todo> {
    const t = this.todos.find(x => x.id === id)!
    t.completed = !t.completed
    return this.simulateNetwork(t)
  }
}
