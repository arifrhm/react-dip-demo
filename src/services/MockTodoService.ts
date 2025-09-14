import { ITodoService, Todo } from './ITodoService'

// Alternative implementation (e.g., for testing or storybook)
export class MockTodoService implements ITodoService {
  private todos: Todo[] = [
    { id: 101, title: 'Mock: write tests', completed: true },
    { id: 102, title: 'Mock: document DIP', completed: false }
  ]

  async getTodos(): Promise<Todo[]> {
    return Promise.resolve([...this.todos])
  }

  async addTodo(title: string): Promise<Todo> {
    const newTodo: Todo = { id: Date.now(), title, completed: false }
    this.todos.push(newTodo)
    return Promise.resolve(newTodo)
  }

  async toggleTodo(id: number): Promise<Todo> {
    const t = this.todos.find(x => x.id === id)!
    t.completed = !t.completed
    return Promise.resolve(t)
  }
}
