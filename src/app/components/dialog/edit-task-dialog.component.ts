import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, viewChildren } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
import { Priority, Recurrence, Subtask, Task } from '../../models/task';
import { LabelService } from '../../services/label.service';
import { LanguageService } from '../../services/language.service';
import { TaskService } from '../../services/task.service';
import { dueInfo, fromIsoDate, toIsoDate } from '../../shared/due-date';
import { errorMessage } from '../../shared/http-error';
import { PRIORITIES, PRIORITY_KEYS } from '../../shared/priority';
import { RECURRENCE_KEYS, RECURRENCES } from '../../shared/recurrence';
import { LABELS_DIALOG_TITLE_ID, LabelsDialogComponent } from '../labels/labels-dialog.component';

export interface EditTaskDialogData {
  task: Task;
}

/** Subtasks one task can have, as the API allows. */
export const MAX_SUBTASKS = 50;
export const SUBTASK_TITLE_MAX = 200;

/** A checklist row being edited: `key` tells rows apart, also the new ones that have no id yet. */
interface ChecklistRow extends Pick<Subtask, 'title' | 'completed'> {
  key: number;
  id?: number;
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
    MatDatepickerModule,
    CdkDropList,
    CdkDrag,
    CdkDragHandle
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
  protected readonly recurrences = RECURRENCES;
  private readonly dialogRef = inject<MatDialogRef<EditTaskDialogComponent, Task>>(MatDialogRef);
  protected readonly task = inject<EditTaskDialogData>(MAT_DIALOG_DATA).task;
  /** The task's due date as its card shows it. */
  protected readonly due = computed(() => dueInfo(this.task, new Date(), this.i18n.language()));

  protected readonly saving = signal(false);
  protected readonly subtaskTitleMax = SUBTASK_TITLE_MAX;
  private nextKey = 0;
  protected readonly checklist = signal<ChecklistRow[]>(
    (this.task.subtasks ?? []).map(({ id, title, completed }) => ({ key: this.nextKey++, id, title, completed }))
  );
  protected readonly checklistFull = computed(() => this.checklist().length >= MAX_SUBTASKS);
  private readonly itemInputs = viewChildren<ElementRef<HTMLInputElement>>('itemInput');
  protected readonly editForm = inject(NonNullableFormBuilder).group({
    title: [this.task.title, [Validators.required, Validators.maxLength(100)]],
    description: [this.task.description ?? '', Validators.maxLength(400)],
    completed: [this.task.completed],
    dueDate: [fromIsoDate(this.task.dueDate)],
    priority: [(this.task.priority ?? 0) as Priority],
    labelIds: [this.task.labelIds ?? []],
    recurrence: [(this.task.recurrence ?? 0) as Recurrence]
  });

  constructor() {
    // A task that repeats needs a date to repeat from: today, unless the user picks another
    this.editForm.controls.recurrence.valueChanges.pipe(takeUntilDestroyed()).subscribe(recurrence => {
      const dueDate = this.editForm.controls.dueDate;
      if (recurrence && !dueDate.value) {
        const now = new Date();
        dueDate.setValue(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
      }
    });
  }

  protected recurrenceName(recurrence: Recurrence): string {
    return this.i18n.t().editDialog.recurrences[RECURRENCE_KEYS[recurrence]];
  }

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

  addItem(input: HTMLInputElement): void {
    const title = input.value.trim();
    if (!title || this.checklistFull()) {
      return;
    }
    this.checklist.update(rows => [...rows, { key: this.nextKey++, title, completed: false }]);
    input.value = '';
  }

  updateItem(index: number, changes: Partial<ChecklistRow>): void {
    this.checklist.update(rows => rows.map((row, i) => (i === index ? { ...row, ...changes } : row)));
  }

  removeItem(index: number): void {
    this.checklist.update(rows => rows.filter((_, i) => i !== index));
  }

  dropItem(event: CdkDragDrop<ChecklistRow[]>): void {
    this.moveItem(event.previousIndex, event.currentIndex);
  }

  /** In an item's field: Enter stays in the dialog, Alt+Up/Down moves the item (dragging without a mouse). */
  onItemKey(event: KeyboardEvent, index: number): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      return;
    }
    const step = event.altKey ? { ArrowUp: -1, ArrowDown: 1 }[event.key] : undefined;
    const target = index + (step ?? 0);
    if (!step || target < 0 || target >= this.checklist().length) {
      return;
    }
    event.preventDefault();
    this.moveItem(index, target);
    // Keep the focus on the moved item once its row is in the new place
    queueMicrotask(() => this.itemInputs()[target]?.nativeElement.focus());
  }

  private moveItem(from: number, to: number): void {
    if (from === to) {
      return;
    }
    const rows = [...this.checklist()];
    moveItemInArray(rows, from, to);
    this.checklist.set(rows);
  }

  onSubmit(): void {
    if (this.editForm.invalid || this.saving()) {
      return;
    }

    const { title, description, completed, dueDate, priority, labelIds, recurrence } = this.editForm.getRawValue();
    this.saving.set(true);
    this.taskService
      .updateTask(this.task.id, {
        title: title.trim(),
        description: description.trim(),
        completed,
        dueDate: toIsoDate(dueDate),
        priority,
        labelIds,
        recurrence,
        today: toIsoDate(new Date())!,
        // Rows left blank are dropped, as if removed
        subtasks: this.checklist()
          .filter(row => row.title.trim())
          .map(({ id, title, completed }) => ({ id, title: title.trim(), completed }))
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
