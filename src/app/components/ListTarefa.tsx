'use client'

import React from 'react'
import Link from 'next/link'
import { useTasks } from '@/app/context/TasksContext'

export default function TaskList() {
  const { tasks, dispatch } = useTasks()

  if (!tasks.length) return <div>Nenhuma tarefa ainda.</div>

  return (
    <ul className="grid gap-3">
      {tasks
        .slice()
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
        .map(task => (
          <li key={task.id} className="card p-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className={`text-lg font-semibold ${task.completed ? 'line-through opacity-60' : ''}`}>
                  {task.title}
                </h3>
                {task.description && <p className="text-sm opacity-80">{task.description}</p>}
                <p className="text-xs opacity-60">Criada: {new Date(task.createdAt).toLocaleString()}</p>
              </div>

              <div className="flex flex-col gap-2 bg-blue-900 p-6 rounded-2xl">
                <button
                  className="btn btn-sm cursor-pointer"
                  onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
                >
                  {task.completed ? 'Reabrir' : 'Concluir'}
                </button>

                <Link href={`/tarefas/edit/${task.id}`} className="btn btn-outline btn-sm cursor-pointer">
                  Editar
                </Link>

                <button
                  className="btn btn-ghost btn-sm text-red-600 cursor-pointer"
                  onClick={() => dispatch({ type: 'REMOVE_TASK', payload: task.id })}
                >
                  Excluir
                </button>
              </div>
            </div>
          </li>
        ))}
    </ul>
  )
}