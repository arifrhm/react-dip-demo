import React, { useEffect, useState } from 'react'
import { useTodoService } from '../context/ServiceContext'
import { TodoItem } from './TodoItem'
import { Todo } from '../services/ITodoService'

export const TodoList: React.FC = () => {
  const service = useTodoService() // <-- using abstraction (ITodoService)
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTitle, setNewTitle] = useState('')

  useEffect(() => {
    service.getTodos().then(setTodos)
  }, [service])

  const add = async () => {
    if (!newTitle.trim()) return
    const added = await service.addTodo(newTitle)
    setTodos(prev => [...prev, added])
    setNewTitle('')
  }

  const toggle = async (id: number) => {
    const updated = await service.toggleTodo(id)
    setTodos(prev => prev.map(t => (t.id === id ? updated : t)))
  }

  return (
    <div>
      <h2>Todo List</h2>
      <div>
        <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Add todo" />
        <button onClick={add}>Add</button>
      </div>

      <ul>
        {todos.map(t => (
          <TodoItem key={t.id} todo={t} onToggle={toggle} />
        ))}
      </ul>
    </div>
  )
}
