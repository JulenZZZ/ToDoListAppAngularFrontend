import { Task } from '../../models/task';
import { MOCK_USER_ID } from './user.mock';

export function mockTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 1,
    title: 'Buy milk',
    description: 'Semi-skimmed',
    completed: false,
    dueDate: null,
    position: 0,
    userId: MOCK_USER_ID,
    ...overrides
  };
}

/** Two pending tasks and one completed task. */
export const MOCK_TASKS: Task[] = [
  mockTask({ id: 1 }),
  mockTask({ id: 2, title: 'Call the dentist', description: '' }),
  mockTask({ id: 3, title: 'Pay rent', description: 'Before the 5th', completed: true })
];
