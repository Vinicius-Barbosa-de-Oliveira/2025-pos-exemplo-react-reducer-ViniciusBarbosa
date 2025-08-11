'use client'

import React from 'react'
import AddTask from '@/app/components/AddTarefa'
import TaskList from '@/app/components/ListTarefa'

export default function TodosPage() {
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-center text-2xl bg-blue-500 p-4 mb-4 rounded-3xl">Minhas Tarefas</h1>

      <section className="container mx-auto bg-blue-300 p-6 mb-4 rounded-3xl">
        <AddTask />
      </section>
       
      <section className="container mx-auto bg-blue-300 p-6 mb-4 rounded-3xl">
        <TaskList />
      </section>
    </main>
  )
}