import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task.service';
import { errorMessage } from '../../shared/http-error';
import { EditTaskDialogComponent, EditTaskDialogData } from '../dialog/edit-task-dialog.component';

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
    MatTooltipModule
  ],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardsComponent {
  private readonly taskService = inject(TaskService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly tasks = signal<Task[]>([]);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly pendingTasks = computed(() => this.tasks().filter(task => !task.completed));
  protected readonly completedTasks = computed(() => this.tasks().filter(task => task.completed));

  protected readonly newTaskForm = inject(NonNullableFormBuilder).group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', Validators.maxLength(400)]
  });

  constructor() {
    this.loadTasks();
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
    this.taskService.createTask({ title, description }).subscribe({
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

  deleteTask(task: Task): void {
    this.taskService.deleteTask(task.id).subscribe({
      next: () => this.tasks.update(tasks => tasks.filter(t => t.id !== task.id)),
      error: (error: unknown) => this.notify(errorMessage(error, 'Could not delete the task.'))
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

  private notify(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 5000 });
  }
}
