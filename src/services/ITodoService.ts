// Abstraction that serves as a contract between high-level and low-level modules
export type Todo = {
  id: number
  title: string
  completed: boolean
}

export interface ITodoService {
  getTodos(): Promise<Todo[]>
  addTodo(title: string): Promise<Todo>
  toggleTodo(id: number): Promise<Todo>
}
