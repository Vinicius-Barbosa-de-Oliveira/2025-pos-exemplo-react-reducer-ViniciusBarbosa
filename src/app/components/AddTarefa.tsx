'use client'

import React from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useForm } from 'react-hook-form'
import { useTasks } from '@/app/context/TasksContext'
import { Task } from '@/app/types/tarefas'

type FormValues = {
  title: string
  description?: string
}

export default function AddTask() {
  const { register, handleSubmit, reset } = useForm<FormValues>()
  const { dispatch } = useTasks()

  const onSubmit = (data: FormValues) => {
    const newTask: Task = {
      id: uuidv4(),
      title: data.title,
      description: data.description,
      completed: false,
      createdAt: new Date(),
    }

    dispatch({ type: 'ADD_TASK', payload: newTask })
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="input-y-4">
      <input
        {...register('title', { required: true })}
        placeholder="Nova tarefa..."
        className="input input-bordered w-full mb-2 "
      />
      <input
        {...register('description', { required: false })}
        placeholder="Descrição (opcional)"
        className="input  w-full mb-2 p-6 text-left"
      />
      <button type="submit" className="btn bg-blue-900 p-2 rounded-2xl houver:bg-blue-700 w-full cursor-pointer">
        Adicionar
      </button>
    </form>
  )
}