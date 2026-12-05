import { Task } from '../../models/task';

export function mockTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 1,
    title: 'Buy milk',
    description: 'Semi-skimmed',
    completed: false,
    dueDate: null,
    position: 0,
    priority: 0,
    recurrence: 0,
    labelIds: [],
    subtasks: [],
    ...overrides
  };
}

/** Two pending tasks and one completed task. */
export const MOCK_TASKS: Task[] = [
  mockTask({ id: 1 }),
  mockTask({ id: 2, title: 'Call the dentist', description: '' }),
  mockTask({ id: 3, title: 'Pay rent', description: 'Before the 5th', completed: true })
];
