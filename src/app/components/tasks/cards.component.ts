import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Label } from '../../models/label';
import { Priority, Task } from '../../models/task';
import { AuthService } from '../../services/auth.service';
import { LabelService } from '../../services/label.service';
import { LanguageService } from '../../services/language.service';
import { TaskService } from '../../services/task.service';
import { localizeDemoTask } from '../../shared/demo-content';
import { byDueDate, dueInfo, formatDueDate, toIsoDate } from '../../shared/due-date';
import { errorMessage } from '../../shared/http-error';
import { byPriority } from '../../shared/priority';
import { LABELS_DIALOG_TITLE_ID, LabelsDialogComponent } from '../labels/labels-dialog.component';
import {
  EDIT_TASK_TITLE_ID,
  EditTaskDialogComponent,
  EditTaskDialogData,
  editTaskDialogSize
} from '../dialog/edit-task-dialog.component';
import { TaskChecklistComponent, SubtaskToggle } from './task-checklist.component';
import { TaskFiltersComponent } from './task-filters.component';

/** How long the "Undo" button stays available after deleting a task. */
export const UNDO_DELETE_MS = 5000;

/** How the pending column is sorted: by due date, or in the order the user dragged the tasks into. */
export type SortMode = 'dueDate' | 'custom';
export const SORT_MODE_KEY = 'taskSort';

function savedSortMode(): SortMode {
  try {
    return localStorage.getItem(SORT_MODE_KEY) === 'custom' ? 'custom' : 'dueDate';
  } catch {
    return 'dueDate';
  }
}

/** Lower case and without accents, so "cafe" finds "Café". */
function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

@Component({
  selector: 'app-cards',
  imports: [
    NgTemplateOutlet,
    ReactiveFormsModule,
    MatCardModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatDividerModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatButtonToggleModule,
    CdkDropList,
    CdkDrag,
    TaskFiltersComponent,
    TaskChecklistComponent
  ],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onShortcut($event)'
  }
})
export class CardsComponent {
  private readonly taskService = inject(TaskService);
  private readonly labelService = inject(LabelService);
  private readonly auth = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly i18n = inject(LanguageService);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  /** Deleted tasks waiting for the undo time to pass before the API call. */
  private readonly pendingDeletes = new Map<number, Task>();

  protected readonly tasks = signal<Task[]>([]);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly query = signal('');
  protected readonly sortMode = signal<SortMode>(savedSortMode());
  protected readonly labels = this.labelService.labels;
  protected readonly showFilters = signal(false);
  protected readonly priorityFilter = signal<Priority[]>([]);
  protected readonly labelFilter = signal<number[]>([]);

  /** The tasks as shown: in a demo, the sample tasks in the current language, like the rest of the app. */
  private readonly shownTasks = computed(() => {
    const tasks = this.tasks();
    if (!this.auth.user()?.isDemo) {
      return tasks;
    }
    const demo = this.i18n.t().demo;
    return tasks.map(task => localizeDemoTask(task, demo));
  });

  protected readonly visibleTasks = computed(() => {
    const terms = normalize(this.query()).split(/\s+/).filter(Boolean);
    const priorities = this.priorityFilter();
    const labelIds = this.labelFilter();
    return this.shownTasks().filter(task => {
      if (priorities.length && !priorities.includes(task.priority ?? 0)) {
        return false;
      }
      if (labelIds.length && !labelIds.some(id => task.labelIds?.includes(id))) {
        return false;
      }
      const text = normalize([task.title, task.description ?? '', ...(task.subtasks ?? []).map(s => s.title)].join(' '));
      return terms.every(term => text.includes(term));
    });
  });
  /** Pending tasks with the nearest deadline first (on the same day, the most urgent), or in the user's order. */
  protected readonly pendingTasks = computed(() => {
    const pending = this.visibleTasks().filter(task => !task.completed);
    return this.sortMode() === 'dueDate' ? pending.sort((a, b) => byDueDate(a, b) || byPriority(a, b)) : pending;
  });
  protected readonly completedTasks = computed(() => this.visibleTasks().filter(task => task.completed));
  protected readonly isSearching = computed(() => this.query().trim().length > 0);
  protected readonly activeFilters = computed(() => this.priorityFilter().length + this.labelFilter().length);
  protected readonly isFiltering = computed(() => this.activeFilters() > 0);
  /** A filtered list would give misleading positions, so dragging waits until the search and filters are cleared. */
  protected readonly canDrag = computed(() => !this.isSearching() && !this.isFiltering());
  protected readonly canReorderPending = computed(() => this.canDrag() && this.sortMode() === 'custom');

  protected readonly newTaskForm = inject(NonNullableFormBuilder).group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', Validators.maxLength(400)],
    dueDate: [null as Date | null]
  });

  protected dueInfo(task: Task) {
    return dueInfo(task, new Date(), this.i18n.language());
  }

  /** The task's labels that still exist, in name order. */
  protected labelsOf(task: Task): Label[] {
    return this.labels().filter(label => task.labelIds?.includes(label.id));
  }

  protected priorityText(task: Task): string | null {
    return task.priority ? this.i18n.t().tasks.priorityChip[task.priority] : null;
  }

  protected repeatText(task: Task): string | null {
    return task.recurrence ? this.i18n.t().tasks.repeatChip[task.recurrence] : null;
  }

  constructor() {
    this.loadTasks();
    this.labelService.load().subscribe({
      error: (error: unknown) => this.notify(this.i18n.t().errors.loadLabels, error)
    });
    // Leaving the page confirms any delete that can still be undone.
    inject(DestroyRef).onDestroy(() => {
      for (const task of this.pendingDeletes.values()) {
        this.commitDelete(task);
      }
    });
  }

  loadTasks(): void {
    this.loading.set(true);
    this.taskService.getTasksByUser().subscribe({
      next: tasks => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.loading.set(false);
        this.notify(this.i18n.t().errors.loadTasks, error);
      }
    });
  }

  createTask(): void {
    const title = this.newTaskForm.controls.title.value.trim();
    if (!title || this.newTaskForm.invalid || this.saving()) {
      return;
    }

    this.saving.set(true);
    const description = this.newTaskForm.controls.description.value.trim();
    const dueDate = toIsoDate(this.newTaskForm.controls.dueDate.value);
    this.taskService.createTask({ title, description, dueDate }).subscribe({
      next: created => {
        this.tasks.update(tasks => [created, ...tasks]);
        this.newTaskForm.reset();
        this.saving.set(false);
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.notify(this.i18n.t().errors.createTask, error);
      }
    });
  }

  /** Hides the task at once and deletes it on the server unless the user presses Undo. */
  deleteTask(task: Task): void {
    const index = this.tasks().findIndex(t => t.id === task.id);
    this.tasks.update(tasks => tasks.filter(t => t.id !== task.id));
    this.pendingDeletes.set(task.id, task);

    const t = this.i18n.t().tasks;
    const ref = this.snackBar.open(t.deleted(task.title), t.undo, { duration: UNDO_DELETE_MS });
    ref.afterDismissed().subscribe(({ dismissedByAction }) => {
      if (!this.pendingDeletes.has(task.id)) {
        return;
      }
      if (dismissedByAction) {
        this.pendingDeletes.delete(task.id);
        this.restore(task, index);
      } else {
        this.commitDelete(task, index);
      }
    });
  }

  openEditDialog(task: Task): void {
    this.dialog
      .open<EditTaskDialogComponent, EditTaskDialogData, Task>(EditTaskDialogComponent, {
        ...editTaskDialogSize(),
        ariaLabelledBy: EDIT_TASK_TITLE_ID,
        // The title field, as before the close button came first in the dialog
        autoFocus: 'input[formcontrolname="title"]',
        data: { task }
      })
      .afterClosed()
      .subscribe(updated => {
        if (updated) {
          this.tasks.update(tasks => tasks.map(t => (t.id === updated.id ? updated : t)));
        }
      });
  }

  openLabelsDialog(): void {
    this.dialog
      .open(LabelsDialogComponent, {
        ...editTaskDialogSize(),
        ariaLabelledBy: LABELS_DIALOG_TITLE_ID,
        autoFocus: 'input'
      })
      .afterClosed()
      .subscribe(() => this.forgetDeletedLabels());
  }

  setSortMode(mode: SortMode): void {
    this.sortMode.set(mode);
    try {
      localStorage.setItem(SORT_MODE_KEY, mode);
    } catch {
      // Private mode: the choice lasts until the page is closed
    }
  }

  /** Reorders a column, or completes / reopens a task dropped on the other column. */
  drop(event: CdkDragDrop<Task[], Task[], Task>): void {
    const task = event.item.data;
    const toCompleted = event.container.id === 'completed-list';

    if (event.previousContainer === event.container) {
      if (event.previousIndex === event.currentIndex) {
        return;
      }
      const column = this.inOrder(toCompleted);
      moveItemInArray(column, event.previousIndex, event.currentIndex);
      this.applyOrder(toCompleted ? [...this.inOrder(false), ...column] : [...column, ...this.inOrder(true)]);
      return;
    }

    // Sorted by due date, the drop position means nothing: the task goes first in the user's order
    this.move(task, toCompleted, !toCompleted && this.sortMode() === 'dueDate' ? 0 : event.currentIndex);
  }

  /** Ticks a checklist item on the card at once, and unticks it again if saving fails. */
  toggleSubtask(task: Task, { subtask, completed }: SubtaskToggle): void {
    const setState = (state: boolean) =>
      this.tasks.update(tasks =>
        tasks.map(t =>
          t.id === task.id ? { ...t, subtasks: t.subtasks.map(s => (s.id === subtask.id ? { ...s, completed: state } : s)) } : t
        )
      );
    setState(completed);
    this.taskService.setSubtaskState(task.id, subtask.id, completed).subscribe({
      error: (error: unknown) => {
        setState(!completed);
        this.notify(this.i18n.t().errors.saveSubtask, error);
      }
    });
  }

  /** The checkbox on each card: the keyboard-friendly way to complete or reopen a task. */
  toggleCompleted(task: Task): void {
    this.move(task, !task.completed, 0);
  }

  clearSearch(): void {
    this.query.set('');
    this.searchInput()?.nativeElement.focus();
  }

  /** "/" focuses the search box, Escape clears it. */
  onShortcut(event: KeyboardEvent): void {
    const input = this.searchInput()?.nativeElement;
    const target = event.target;
    const typing = target instanceof Element && !!target.closest('input, textarea, select, [contenteditable="true"]');

    if (event.key === '/' && !typing && !this.dialog.openDialogs.length) {
      event.preventDefault();
      input?.focus();
    } else if (event.key === 'Escape' && target === input && this.query()) {
      this.query.set('');
    }
  }

  /** After labels are deleted: the API took them off the tasks, so do the same here and in the filter. */
  private forgetDeletedLabels(): void {
    const existing = this.labelService.byId();
    this.labelFilter.update(ids => ids.filter(id => existing.has(id)));
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.labelIds?.every(id => existing.has(id)) ? task : { ...task, labelIds: task.labelIds.filter(id => existing.has(id)) }
      )
    );
  }

  /**
   * Completing a recurring task: the API keeps it pending and moves it to its next date.
   * The message says when it comes back, and Undo puts back its date and checklist.
   */
  private completeRecurring(task: Task): void {
    const { title, description, dueDate } = task;
    this.taskService.updateTask(task.id, { title, description, dueDate, completed: true, today: toIsoDate(new Date())! }).subscribe({
      next: next => {
        this.replaceTask(next);
        const t = this.i18n.t();
        const date = next.dueDate ? formatDueDate(next.dueDate, new Date(), this.i18n.language()) : '';
        this.snackBar
          .open(t.tasks.nextOccurrence(title, date), t.tasks.undo, { duration: UNDO_DELETE_MS })
          .onAction()
          .subscribe(() => this.undoRecurring(task));
      },
      error: (error: unknown) => this.notify(this.i18n.t().errors.moveTask, error)
    });
  }

  private undoRecurring(before: Task): void {
    const { title, description, dueDate, subtasks } = before;
    this.taskService.updateTask(before.id, { title, description, dueDate, completed: false, subtasks, undoCompletion: true }).subscribe({
      next: restored => this.replaceTask(restored),
      error: (error: unknown) => this.notify(this.i18n.t().errors.saveTask, error)
    });
  }

  /** Puts the API's copy of a task in place of the shown one, keeping its place in the list. */
  private replaceTask(updated: Task): void {
    this.tasks.update(tasks => tasks.map(t => (t.id === updated.id ? { ...updated, position: t.position } : t)));
  }

  /** Moves a task to the other column at `index`, saves it, and puts everything back if that fails. */
  private move(task: Task, toCompleted: boolean, index: number): void {
    if (toCompleted && task.recurrence) {
      this.completeRecurring(task);
      return;
    }
    const previous = this.tasks();
    const moved: Task = { ...task, completed: toCompleted };
    const target = this.inOrder(toCompleted);
    target.splice(index, 0, moved);
    const source = this.inOrder(!toCompleted).filter(t => t.id !== task.id);
    this.tasks.set(toCompleted ? [...source, ...target] : [...target, ...source]);

    const { title, description, dueDate } = task;
    // The user's date, so the statistics count the completion on their day
    const today = toIsoDate(new Date())!;
    this.taskService.updateTask(task.id, { title, description, dueDate, completed: toCompleted, today }).subscribe({
      next: updated => {
        this.tasks.update(tasks => tasks.map(t => (t.id === updated.id ? { ...updated, position: t.position } : t)));
        this.saveOrder(previous);
        const t = this.i18n.t();
        this.snackBar.open(toCompleted ? t.tasks.movedToCompleted(title) : t.tasks.movedToPending(title), t.app.close, {
          duration: 2500
        });
      },
      error: (error: unknown) => {
        this.tasks.set(previous);
        this.notify(this.i18n.t().errors.moveTask, error);
      }
    });
  }

  /** One column in the user's order (not sorted by due date). */
  private inOrder(completed: boolean): Task[] {
    return this.tasks().filter(task => task.completed === completed);
  }

  private applyOrder(order: Task[]): void {
    const previous = this.tasks();
    this.tasks.set(order);
    this.saveOrder(previous);
  }

  /** Saves the current order; puts `previous` back if the server refuses it. */
  private saveOrder(previous: Task[]): void {
    this.taskService.reorderTasks(this.tasks().map(task => task.id)).subscribe({
      error: (error: unknown) => {
        this.tasks.set(previous);
        this.notify(this.i18n.t().errors.saveOrder, error);
      }
    });
  }

  private commitDelete(task: Task, index = 0): void {
    this.pendingDeletes.delete(task.id);
    this.taskService.deleteTask(task.id).subscribe({
      error: (error: unknown) => {
        this.restore(task, index);
        this.notify(this.i18n.t().errors.deleteTask, error);
      }
    });
  }

  private restore(task: Task, index: number): void {
    this.tasks.update(tasks => {
      if (tasks.some(t => t.id === task.id)) {
        return tasks;
      }
      const copy = [...tasks];
      copy.splice(Math.min(Math.max(index, 0), copy.length), 0, task);
      return copy;
    });
  }

  /** Shows an error, using the server's own message when it has one for the user. */
  private notify(fallback: string, error: unknown): void {
    const t = this.i18n.t();
    this.snackBar.open(errorMessage(error, fallback, t.errors.unreachable), t.app.close, { duration: 5000 });
  }
}
