import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';
import { errorMessage, identityErrorCodes, tooManyMessage } from '../../../shared/http-error';
import { PASSWORD_PATTERN } from '../register/register.component';

/** Opened from the link in the reset email: /reset-password?user=…&token=… */
@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, RouterLink],
  template: `
    @let t = i18n.t().recovery;
    @let a = i18n.t().auth;
    <div class="auth-container">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
        <h2 class="title">{{ t.resetTitle }}</h2>

        @if (!userId || !token || invalidLink()) {
          <p class="form-note" role="alert">{{ t.invalidLink }}</p>
          <div class="actions"><a mat-flat-button routerLink="/forgot-password">{{ t.requestNew }}</a></div>
        } @else {
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>{{ t.newPassword }}</mat-label>
            <input matInput type="password" formControlName="password" autocomplete="new-password" required />
            @if (form.controls.password.hasError('required')) {
              <mat-error>{{ a.passwordRequired }}</mat-error>
            } @else if (form.controls.password.hasError('minlength')) {
              <mat-error>{{ a.passwordLength }}</mat-error>
            } @else if (form.controls.password.hasError('pattern')) {
              <mat-error>{{ a.passwordPattern }}</mat-error>
            }
          </mat-form-field>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>{{ t.confirmPassword }}</mat-label>
            <input matInput type="password" formControlName="confirm" autocomplete="new-password" required />
            @if (form.controls.confirm.hasError('mismatch')) {
              <mat-error>{{ t.mismatch }}</mat-error>
            }
          </mat-form-field>
          @if (error()) {
            <p class="form-error" role="alert">{{ error() }}</p>
          }
          <div class="actions">
            <button mat-flat-button type="submit" [disabled]="form.invalid || submitting()">
              {{ submitting() ? t.saving : t.save }}
            </button>
          </div>
        }

        <p class="auth-switch"><a routerLink="/login">{{ t.backToLogin }}</a></p>
      </form>
    </div>
  `,
  styleUrl: '../auth-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResetPasswordComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly i18n = inject(LanguageService);

  private readonly query = inject(ActivatedRoute).snapshot.queryParamMap;
  protected readonly userId = this.query.get('user');
  protected readonly token = this.query.get('token');
  protected readonly submitting = signal(false);
  protected readonly invalidLink = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    password: ['', [Validators.required, Validators.minLength(6), Validators.pattern(PASSWORD_PATTERN)]],
    confirm: ['', [Validators.required, (control: AbstractControl) => this.matches(control)]]
  });

  constructor() {
    // Checks the repeated password again when the first one changes
    this.form.controls.password.valueChanges.subscribe(() => this.form.controls.confirm.updateValueAndValidity());
  }

  onSubmit(): void {
    if (this.form.invalid || this.submitting() || !this.userId || !this.token) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set(null);
    this.auth.resetPassword(this.userId, this.token, this.form.getRawValue().password)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          const t = this.i18n.t();
          this.snackBar.open(t.recovery.resetDone, t.app.close, { duration: 5000 });
          this.router.navigate(['/login']);
        },
        error: (error: unknown) => {
          const t = this.i18n.t();
          const tooMany = tooManyMessage(error, t.errors);
          if (tooMany) {
            this.error.set(tooMany);
            return;
          }
          // A used or expired link says InvalidToken; other errors are password rules
          if (identityErrorCodes(error).includes('InvalidToken')) {
            this.invalidLink.set(true);
          } else {
            this.error.set(errorMessage(error, t.profile.saveError, t.errors.unreachable));
          }
        }
      });
  }

  private matches(control: AbstractControl): ValidationErrors | null {
    const password = control.parent?.get('password')?.value;
    return password !== undefined && control.value && control.value !== password ? { mismatch: true } : null;
  }
}
