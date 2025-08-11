'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { Task } from '@/app/types/tarefas'

type Props = {
  initial?: Partial<Task>
  onSubmit: (payload: Partial<Task>) => void
  submitLabel?: string
}

type FormValues = {
  title: string
  description?: string
  completed?: boolean
}

export default function TaskForm({ initial, onSubmit, submitLabel = 'Salvar' }: Props) {
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      title: initial?.title ?? '',
      description: initial?.description ?? '',
      completed: initial?.completed ?? false,
    },
  })

  return (
    <form
      onSubmit={handleSubmit(values => onSubmit(values))}
      className="flex flex-col gap-3"
    >
      <input {...register('title', { required: true })} placeholder="Título" className="input input-bordered" />
      <textarea {...register('description')} placeholder="Descrição" className="textarea textarea-bordered" />
      <label className="flex items-center gap-2">
        <input type="checkbox" {...register('completed')} className="checkbox" /> Concluída
      </label>
      <div className="flex gap-2">
        <button className="btn" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}