import { Task } from '../models/task';

export type DueState = 'overdue' | 'today' | 'soon' | 'later';

export interface DueInfo {
  state: DueState;
  text: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Local calendar date as "YYYY-MM-DD", the format the API stores (no time zone shift). */
export function toIsoDate(date: Date | null | undefined): string | null {
  if (!date || isNaN(date.getTime())) {
    return null;
  }
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** "YYYY-MM-DD" as a local date at midnight. */
export function fromIsoDate(iso: string | null | undefined): Date | null {
  const match = iso ? /^(\d{4})-(\d{2})-(\d{2})/.exec(iso) : null;
  return match ? new Date(+match[1], +match[2] - 1, +match[3]) : null;
}

/** Whole days from today to the date: 0 is today, negative is in the past. */
export function daysUntil(iso: string, today = new Date()): number {
  const due = fromIsoDate(iso)!;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((due.getTime() - start.getTime()) / DAY_MS);
}

export function formatDueDate(iso: string, today = new Date()): string {
  const date = fromIsoDate(iso)!;
  return date.toLocaleDateString('en-US', {
    weekday: Math.abs(daysUntil(iso, today)) < 7 ? 'short' : undefined,
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === today.getFullYear() ? undefined : 'numeric'
  });
}

/** How a task's due date reads on its card; completed tasks are never overdue. */
export function dueInfo(task: Pick<Task, 'dueDate' | 'completed'>, today = new Date()): DueInfo | null {
  if (!task.dueDate) {
    return null;
  }
  const date = formatDueDate(task.dueDate, today);
  if (task.completed) {
    return { state: 'later', text: `Due ${date}` };
  }
  const days = daysUntil(task.dueDate, today);
  if (days < 0) {
    return { state: 'overdue', text: `Overdue · ${date}` };
  }
  if (days === 0) {
    return { state: 'today', text: 'Due today' };
  }
  if (days === 1) {
    return { state: 'soon', text: 'Due tomorrow' };
  }
  return { state: days < 7 ? 'soon' : 'later', text: `Due ${date}` };
}

/** Earliest due date first; tasks without one go last and keep their order. */
export function byDueDate(a: Pick<Task, 'dueDate'>, b: Pick<Task, 'dueDate'>): number {
  if (a.dueDate === b.dueDate) {
    return 0;
  }
  if (!a.dueDate) {
    return 1;
  }
  if (!b.dueDate) {
    return -1;
  }
  return a.dueDate < b.dueDate ? -1 : 1;
}
