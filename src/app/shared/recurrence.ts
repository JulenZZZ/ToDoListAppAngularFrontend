import { Recurrence } from '../models/task';

/** In the order the picker shows them. */
export const RECURRENCES: readonly Recurrence[] = [0, 1, 2, 3, 4, 5];

/** Keys of the recurrence names in the translations. */
export const RECURRENCE_KEYS = {
  0: 'none',
  1: 'daily',
  2: 'weekdays',
  3: 'weekly',
  4: 'monthly',
  5: 'yearly'
} as const satisfies Record<Recurrence, string>;
