import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize } from 'rxjs';
import { Priority, Task } from '../../models/task';
import { LabelService } from '../../services/label.service';
import { LanguageService } from '../../services/language.service';
import { TaskService } from '../../services/task.service';
import { dueInfo, fromIsoDate, toIsoDate } from '../../shared/due-date';
import { errorMessage } from '../../shared/http-error';
import { PRIORITIES, PRIORITY_KEYS } from '../../shared/priority';
import { LABELS_DIALOG_TITLE_ID, LabelsDialogComponent } from '../labels/labels-dialog.component';

export interface EditTaskDialogData {
  task: Task;
}

/** Id of the dialog's heading, for the dialog's aria-labelledby. */
export const EDIT_TASK_TITLE_ID = 'edit-task-dialog-title';

/** On phones the dialog fills the screen, so the keyboard does not cover the fields. */
export function editTaskDialogSize(phone = matchMedia('(max-width: 599px)').matches) {
  return phone
    ? { width: '100vw', maxWidth: '100vw', height: '100dvh', maxHeight: '100dvh', panelClass: 'full-screen-dialog' }
    : { width: '480px', maxWidth: 'calc(100vw - 32px)' };
}

@Component({
  selector: 'app-edit-task-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatIconModule,
    MatDatepickerModule
  ],
  templateUrl: './edit-task-dialog.component.html',
  styleUrl: './edit-task-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditTaskDialogComponent {
  private readonly taskService = inject(TaskService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);
  private readonly labelService = inject(LabelService);
  protected readonly i18n = inject(LanguageService);
  protected readonly labels = this.labelService.labels;
  /** Most urgent last, so the row reads none, low, medium, high. */
  protected readonly priorities = [...PRIORITIES].reverse();
  private readonly dialogRef = inject<MatDialogRef<EditTaskDialogComponent, Task>>(MatDialogRef);
  protected readonly task = inject<EditTaskDialogData>(MAT_DIALOG_DATA).task;
  /** The task's due date as its card shows it. */
  protected readonly due = computed(() => dueInfo(this.task, new Date(), this.i18n.language()));

  protected readonly saving = signal(false);
  protected readonly editForm = inject(NonNullableFormBuilder).group({
    title: [this.task.title, [Validators.required, Validators.maxLength(100)]],
    description: [this.task.description ?? '', Validators.maxLength(400)],
    completed: [this.task.completed],
    dueDate: [fromIsoDate(this.task.dueDate)],
    priority: [(this.task.priority ?? 0) as Priority],
    labelIds: [this.task.labelIds ?? []]
  });

  protected priorityName(priority: Priority): string {
    return this.i18n.t().editDialog.priorities[PRIORITY_KEYS[priority]];
  }

  /** Opens the label manager on top; labels made there go on this task, deleted ones come off. */
  manageLabels(): void {
    this.dialog
      .open<LabelsDialogComponent, void, number[]>(LabelsDialogComponent, {
        ...editTaskDialogSize(),
        ariaLabelledBy: LABELS_DIALOG_TITLE_ID,
        autoFocus: 'input'
      })
      .afterClosed()
      .subscribe(created => {
        const existing = this.labelService.byId();
        const control = this.editForm.controls.labelIds;
        control.setValue([...control.value, ...(created ?? [])].filter(id => existing.has(id)));
      });
  }

  onSubmit(): void {
    if (this.editForm.invalid || this.saving()) {
      return;
    }

    const { title, description, completed, dueDate, priority, labelIds } = this.editForm.getRawValue();
    this.saving.set(true);
    this.taskService
      .updateTask(this.task.id, {
        title: title.trim(),
        description: description.trim(),
        completed,
        dueDate: toIsoDate(dueDate),
        priority,
        labelIds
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
