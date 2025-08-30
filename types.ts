export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

export type AddTaskFunction = (title: string, description: string) => void;
export type ToggleTaskFunction = (taskId: string) => void;
export type DeleteTaskFunction = (taskId: string) => void;