import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize } from 'rxjs';
import { Task } from '../../models/task';
import { LanguageService } from '../../services/language.service';
import { TaskService } from '../../services/task.service';
import { fromIsoDate, toIsoDate } from '../../shared/due-date';
import { errorMessage } from '../../shared/http-error';

export interface EditTaskDialogData {
  task: Task;
}

@Component({
  selector: 'app-edit-task-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatInputModule, MatCheckboxModule, MatButtonModule, MatIconModule, MatDatepickerModule],
  templateUrl: './edit-task-dialog.component.html',
  styleUrl: './edit-task-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditTaskDialogComponent {
  private readonly taskService = inject(TaskService);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly i18n = inject(LanguageService);
  private readonly dialogRef = inject<MatDialogRef<EditTaskDialogComponent, Task>>(MatDialogRef);
  private readonly task = inject<EditTaskDialogData>(MAT_DIALOG_DATA).task;

  protected readonly saving = signal(false);
  protected readonly editForm = inject(NonNullableFormBuilder).group({
    title: [this.task.title, [Validators.required, Validators.maxLength(100)]],
    description: [this.task.description ?? '', Validators.maxLength(400)],
    completed: [this.task.completed],
    dueDate: [fromIsoDate(this.task.dueDate)]
  });

  onSubmit(): void {
    if (this.editForm.invalid || this.saving()) {
      return;
    }

    const { title, description, completed, dueDate } = this.editForm.getRawValue();
    this.saving.set(true);
    this.taskService
      .updateTask(this.task.id, {
        title: title.trim(),
        description: description.trim(),
        completed,
        dueDate: toIsoDate(dueDate)
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: updated => this.dialogRef.close(updated),
        // Keep the dialog open so the user does not lose their changes.
        error: (error: unknown) => {
          const t = this.i18n.t();
          this.snackBar.open(errorMessage(error, t.errors.saveTask, t.errors.unreachable), t.app.close, { duration: 5000 });
        }
      });
  }
}
