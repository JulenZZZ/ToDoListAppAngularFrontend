import { Priority, Task } from '../models/task';

/** From most to least urgent, the order the pickers and filters show them in. */
export const PRIORITIES: readonly Priority[] = [3, 2, 1, 0];

/** Keys of the priority names in the translations. */
export const PRIORITY_KEYS = { 0: 'none', 1: 'low', 2: 'medium', 3: 'high' } as const satisfies Record<Priority, string>;

/** More urgent first; tasks from the API before this feature have no priority yet. */
export function byPriority(a: Pick<Task, 'priority'>, b: Pick<Task, 'priority'>): number {
  return (b.priority ?? 0) - (a.priority ?? 0);
}
