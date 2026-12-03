export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  /** Calendar date "YYYY-MM-DD", or null when the task has no deadline. */
  dueDate: string | null;
  /** Place in the user's own order, kept by the API. */
  position: number;
  userId: string;
}

/** Body for creating a task: the API assigns the id and the owner. */
export type NewTask = Pick<Task, 'title' | 'description' | 'dueDate'>;

/** Body for updating a task. */
export type TaskChanges = Pick<Task, 'title' | 'description' | 'completed' | 'dueDate'>;
