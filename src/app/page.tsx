'use client'

import React from 'react'
import AddTask from '@/app/components/AddTarefa'
import TaskList from '@/app/components/ListTarefa'

export default function HomePage() {
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Minhas Tarefas</h1>

      <section className="mb-6">
        <AddTask />
      </section>

      <section>
        <TaskList />
      </section>
    </main>
  )
}