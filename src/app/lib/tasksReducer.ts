import { Task } from "@/app/types/tarefas"

export type Action =
  | { type: "INIT"; payload: Task[] }
  | { type: "ADD_TASK"; payload: Task }
  | { type: "REMOVE_TASK"; payload: string }
  | { type: "TOGGLE_TASK"; payload: string }
  | { type: "EDIT_TASK"; payload: Task }

export function tasksReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "INIT":
      return action.payload
    case "ADD_TASK":
      return [...state, action.payload]
    case "REMOVE_TASK":
      return state.filter(task => task.id !== action.payload)
    case "TOGGLE_TASK":
      return state.map(task =>
        task.id === action.payload ? { ...task, completed: !task.completed } : task
      )
    case "EDIT_TASK":
      return state.map(task => (task.id === action.payload.id ? action.payload : task))
    default:
      return state
  }
}