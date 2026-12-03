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
import { MatCardModule } from '@angular/material/card';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task.service';
import { byDueDate, dueInfo, toIsoDate } from '../../shared/due-date';
import { errorMessage } from '../../shared/http-error';
import { EditTaskDialogComponent, EditTaskDialogData } from '../dialog/edit-task-dialog.component';

/** How long the "Undo" button stays available after deleting a task. */
export const UNDO_DELETE_MS = 5000;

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
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatDividerModule,
    MatTooltipModule,
    MatDatepickerModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onShortcut($event)'
  }
})
export class CardsComponent {
  private readonly taskService = inject(TaskService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  /** Deleted tasks waiting for the undo time to pass before the API call. */
  private readonly pendingDeletes = new Map<number, Task>();

  protected readonly tasks = signal<Task[]>([]);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly query = signal('');

  protected readonly visibleTasks = computed(() => {
    const terms = normalize(this.query()).split(/\s+/).filter(Boolean);
    if (!terms.length) {
      return this.tasks();
    }
    return this.tasks().filter(task => {
      const text = normalize(`${task.title} ${task.description ?? ''}`);
      return terms.every(term => text.includes(term));
    });
  });
  /** Pending tasks with the nearest deadline first. */
  protected readonly pendingTasks = computed(() =>
    this.visibleTasks()
      .filter(task => !task.completed)
      .sort(byDueDate)
  );
  protected readonly completedTasks = computed(() => this.visibleTasks().filter(task => task.completed));
  protected readonly isSearching = computed(() => this.query().trim().length > 0);

  protected readonly newTaskForm = inject(NonNullableFormBuilder).group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', Validators.maxLength(400)],
    dueDate: [null as Date | null]
  });

  protected readonly dueInfo = dueInfo;

  constructor() {
    this.loadTasks();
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
        this.notify(errorMessage(error, 'Could not load your tasks.'));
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
        this.notify(errorMessage(error, 'Could not create the task.'));
      }
    });
  }

  /** Hides the task at once and deletes it on the server unless the user presses Undo. */
  deleteTask(task: Task): void {
    const index = this.tasks().findIndex(t => t.id === task.id);
    this.tasks.update(tasks => tasks.filter(t => t.id !== task.id));
    this.pendingDeletes.set(task.id, task);

    const ref = this.snackBar.open(`"${task.title}" deleted`, 'Undo', { duration: UNDO_DELETE_MS });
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
        width: '400px',
        data: { task }
      })
      .afterClosed()
      .subscribe(updated => {
        if (updated) {
          this.tasks.update(tasks => tasks.map(t => (t.id === updated.id ? updated : t)));
        }
      });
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

  private commitDelete(task: Task, index = 0): void {
    this.pendingDeletes.delete(task.id);
    this.taskService.deleteTask(task.id).subscribe({
      error: (error: unknown) => {
        this.restore(task, index);
        this.notify(errorMessage(error, 'Could not delete the task.'));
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

  private notify(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 5000 });
  }
}
