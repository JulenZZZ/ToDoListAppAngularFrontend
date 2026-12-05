import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { Label, LABEL_COLORS, LABEL_NAME_MAX, LabelColor } from '../../models/label';
import { LabelService } from '../../services/label.service';
import { LanguageService } from '../../services/language.service';
import { apiErrorCode, errorMessage } from '../../shared/http-error';
import { ColorPickerComponent } from './color-picker.component';

/** Id of the dialog's heading, for the dialog's aria-labelledby. */
export const LABELS_DIALOG_TITLE_ID = 'labels-dialog-title';

/**
 * Creates, renames, recolors and deletes the user's labels.
 * Closes with the ids of the labels created in it, so the edit dialog can put them on its task.
 */
@Component({
  selector: 'app-labels-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule, MatInputModule, ColorPickerComponent],
  templateUrl: './labels-dialog.component.html',
  styleUrl: './labels-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LabelsDialogComponent {
  private readonly labelService = inject(LabelService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialogRef = inject<MatDialogRef<LabelsDialogComponent, number[]>>(MatDialogRef);
  protected readonly i18n = inject(LanguageService);
  protected readonly labels = this.labelService.labels;
  protected readonly nameMax = LABEL_NAME_MAX;

  protected readonly busy = signal(false);
  protected readonly newName = signal('');
  protected readonly newColor = signal<LabelColor>(this.unusedColor());
  protected readonly editingId = signal<number | null>(null);
  protected readonly editName = signal('');
  protected readonly editColor = signal<LabelColor>('blue');
  protected readonly confirmingId = signal<number | null>(null);
  private readonly created: number[] = [];

  constructor() {
    this.dialogRef.backdropClick().subscribe(() => this.done());
    this.dialogRef.keydownEvents().subscribe(event => {
      if (event.key === 'Escape') {
        this.done();
      }
    });
  }

  add(): void {
    const name = this.newName().trim();
    if (!name || this.busy()) {
      return;
    }
    this.run(this.labelService.create({ name, color: this.newColor() }), label => {
      this.created.push(label.id);
      this.newName.set('');
      this.newColor.set(this.unusedColor());
    });
  }

  startEdit(label: Label): void {
    this.confirmingId.set(null);
    this.editingId.set(label.id);
    this.editName.set(label.name);
    this.editColor.set(label.color);
  }

  saveEdit(label: Label): void {
    const name = this.editName().trim();
    if (!name || this.busy()) {
      return;
    }
    if (name === label.name && this.editColor() === label.color) {
      this.editingId.set(null);
      return;
    }
    this.run(this.labelService.update(label.id, { name, color: this.editColor() }), () => this.editingId.set(null));
  }

  remove(label: Label): void {
    if (this.busy()) {
      return;
    }
    this.run(this.labelService.remove(label.id), () => {
      this.confirmingId.set(null);
      const t = this.i18n.t();
      this.snackBar.open(t.labels.deleted(label.name), t.app.close, { duration: 3000 });
    }, this.i18n.t().errors.deleteLabel);
  }

  /** Closes the dialog, telling the opener which labels are new. */
  done(): void {
    this.dialogRef.close([...this.created]);
  }

  /** The first color no label uses yet, so new labels look different from the old ones. */
  private unusedColor(): LabelColor {
    const used = new Set(this.labelService.labels().map(label => label.color));
    return LABEL_COLORS.find(color => !used.has(color)) ?? 'blue';
  }

  private run<T>(request: Observable<T>, onSuccess: (result: T) => void, fallback = this.i18n.t().errors.saveLabel): void {
    this.busy.set(true);
    request.subscribe({
      next: result => {
        this.busy.set(false);
        onSuccess(result);
      },
      error: (error: unknown) => {
        this.busy.set(false);
        const t = this.i18n.t();
        const code = apiErrorCode(error);
        const message =
          code === 'duplicate_label'
            ? t.errors.duplicateLabel
            : code === 'too_many_labels'
              ? t.errors.tooManyLabels
              : errorMessage(error, fallback, t.errors.unreachable);
        this.snackBar.open(message, t.app.close, { duration: 5000 });
      }
    });
  }
}
