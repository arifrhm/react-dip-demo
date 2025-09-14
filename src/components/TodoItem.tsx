import React from 'react'
import { Todo } from '../services/ITodoService'

export const TodoItem: React.FC<{ todo: Todo; onToggle: (id: number) => void }> = ({ todo, onToggle }) => {
  return (
    <li style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
      {' '}
      {todo.title}
    </li>
  )
}
