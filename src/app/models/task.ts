/** How urgent a task is: 0 none, 1 low, 2 medium, 3 high (the numbers the API uses). */
export type Priority = 0 | 1 | 2 | 3;

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  /** Calendar date "YYYY-MM-DD", or null when the task has no deadline. */
  dueDate: string | null;
  /** Place in the user's own order, kept by the API. */
  position: number;
  priority: Priority;
  /** Ids of the user's labels on this task. */
  labelIds: number[];
  /** The task's checklist, first to last. */
  subtasks: Subtask[];
}

export interface Subtask {
  id: number;
  title: string;
  completed: boolean;
}

/** A checklist item sent with a task: without an id it is new, and items left out are removed. */
export type SubtaskInput = Pick<Subtask, 'title' | 'completed'> & { id?: number };

/** Body for creating a task: the API assigns the id and the owner. */
export type NewTask = Pick<Task, 'title' | 'description' | 'dueDate'> &
  Partial<Pick<Task, 'priority' | 'labelIds'>> & { subtasks?: SubtaskInput[] };

/** Body for updating a task. Without priority, labelIds or subtasks, the task keeps the ones it has. */
export type TaskChanges = Pick<Task, 'title' | 'description' | 'completed' | 'dueDate'> &
  Partial<Pick<Task, 'priority' | 'labelIds'>> & { subtasks?: SubtaskInput[] };
