import './globals.css'
import React from 'react'
import { TasksProvider } from '@/app/context/TasksContext'

export const metadata = {
  title: 'Todo App - Next + shadcn',
  description: 'Lista de tarefas com shadcn/ui e Tailwind',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <TasksProvider>
          <div className="min-h-screen bg-gray-50 text-gray-900">{children}</div>
        </TasksProvider>

        {/* Aqui o Toaster do shadcn se integra. Se você usar o componente Toaster do shadcn,
            importe e coloque aqui, por exemplo: <Toaster />  */}
      </body>
    </html>
  )
}