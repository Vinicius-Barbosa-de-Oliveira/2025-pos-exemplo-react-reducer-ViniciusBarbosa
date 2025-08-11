'use client'

import React from 'react'
import { useRouter, useParams } from 'next/navigation'
import TaskForm from '@/app/components/FormTarefa'
import { useTasks } from '@/app/context/TasksContext'
import { Task } from '@/app/types/tarefas'

export default function EditTaskPage() {
  const router = useRouter()
  const params = useParams()
  const { tasks, dispatch } = useTasks()
  const id = params?.id

  const task = tasks.find(t => t.id === id) as Task | undefined

  if (!task) {
    return (
      <main className="container mx-auto p-6">
        <p>Tarefa não encontrada.</p>
      </main>
    )
  }

  const handleSubmit = (payload: Partial<Task>) => {
    const updated: Task = {
      ...task,
      title: payload.title ?? task.title,
      description: payload.description ?? task.description,
      completed: payload.completed ?? task.completed,
    }

    dispatch({ type: 'EDIT_TASK', payload: updated })
    router.push('/tarefas')
  }

  return (
    <main className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Editar Tarefa</h1>
      <TaskForm initial={task} onSubmit={handleSubmit} submitLabel="Salvar alterações" />
    </main>
  )
}