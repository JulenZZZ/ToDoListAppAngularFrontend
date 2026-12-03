import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { finalize } from 'rxjs';
import { AccountService } from '../../services/account.service';
import { LanguageService } from '../../services/language.service';
import { errorMessage, identityErrorCodes, tooManyMessage } from '../../shared/http-error';

/** Asks for the password and deletes the account. Closes with true once it is gone. */
@Component({
  selector: 'app-delete-account-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatInputModule],
  template: `
    @let t = i18n.t().deleteDialog;
    <form [formGroup]="form" (ngSubmit)="confirm()">
      <h2 mat-dialog-title>{{ t.title }}</h2>
      <mat-dialog-content>
        @if (demo) {
          <p>{{ t.demoText }}</p>
        } @else {
          <p>{{ t.text }}</p>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>{{ t.password }}</mat-label>
            <input matInput type="password" formControlName="password" autocomplete="current-password" required />
          </mat-form-field>
        }
        @if (error()) {
          <p class="error" role="alert">{{ error() }}</p>
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button type="button" mat-dialog-close>{{ t.cancel }}</button>
        <button mat-flat-button class="danger" type="submit" [disabled]="form.invalid || deleting()">
          {{ deleting() ? t.deleting : t.confirm }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: `
    .full-width { width: 100%; }
    .error { margin: 0; color: var(--mat-sys-error); }
    .danger { --mdc-filled-button-container-color: var(--mat-sys-error); --mdc-filled-button-label-text-color: var(--mat-sys-on-error); }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeleteAccountDialogComponent {
  private readonly account = inject(AccountService);
  private readonly dialogRef = inject(MatDialogRef<DeleteAccountDialogComponent, boolean>);
  protected readonly i18n = inject(LanguageService);
  protected readonly deleting = signal(false);
  protected readonly error = signal<string | null>(null);
  /** Demo accounts have no password anyone knows: no field to fill. */
  protected readonly demo = !!inject<{ demo?: boolean } | null>(MAT_DIALOG_DATA, { optional: true })?.demo;
  protected readonly form = inject(NonNullableFormBuilder).group({ password: ['', this.demo ? [] : Validators.required] });

  confirm(): void {
    if (this.form.invalid || this.deleting()) {
      return;
    }
    this.deleting.set(true);
    this.error.set(null);
    this.account.deleteAccount(this.form.getRawValue().password)
      .pipe(finalize(() => this.deleting.set(false)))
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: (error: unknown) => {
          const t = this.i18n.t();
          this.error.set(
            identityErrorCodes(error).includes('PasswordMismatch')
              ? t.deleteDialog.wrongPassword
              : tooManyMessage(error, t.errors) ?? errorMessage(error, t.profile.saveError, t.errors.unreachable)
          );
        }
      });
  }
}
