'use client'

import React, { createContext, useContext, useEffect, useReducer } from 'react'
import { tasksReducer, Action } from '@/app/lib/tasksReducer'
import { Task } from '@/app/types/tarefas'

type TasksContextType = {
  tasks: Task[]
  dispatch: React.Dispatch<Action>
}

const TasksContext = createContext<TasksContextType | undefined>(undefined)

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, [])

  // carregar do localStorage no mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('tasks')
      if (raw) {
        const parsed: Task[] = JSON.parse(raw)
        dispatch({ type: 'INIT', payload: parsed })
      }
    } catch (e) {
      console.error('Erro ao carregar tasks do localStorage', e)
    }
  }, [])

  // sincronizar
  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    } catch (e) {
      console.error('Erro ao salvar tasks no localStorage', e)
    }
  }, [tasks])

  return <TasksContext.Provider value={{ tasks, dispatch }}>{children}</TasksContext.Provider>
}

export function useTasks() {
  const ctx = useContext(TasksContext)
  if (!ctx) throw new Error('useTasks must be used within TasksProvider')
  return ctx
}