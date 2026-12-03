import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';
import { errorMessage, tooManyMessage } from '../../../shared/http-error';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, MatIconModule, RouterLink],
  template: `
    @let t = i18n.t().recovery;
    <div class="auth-container">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
        <h2 class="title">{{ t.forgotTitle }}</h2>

        @if (features()?.email === false) {
          <p class="form-note" role="status">{{ t.unavailable }}</p>
        } @else if (sent()) {
          <p class="form-note" role="status"><mat-icon aria-hidden="true">mark_email_read</mat-icon> {{ t.sent }}</p>
        } @else {
          <p class="hint">{{ t.forgotIntro }}</p>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>{{ i18n.t().auth.email }}</mat-label>
            <input matInput type="email" formControlName="email" autocomplete="email" required />
            @if (form.controls.email.hasError('required')) {
              <mat-error>{{ i18n.t().auth.emailRequired }}</mat-error>
            } @else if (form.controls.email.hasError('email')) {
              <mat-error>{{ i18n.t().auth.emailInvalid }}</mat-error>
            }
          </mat-form-field>
          @if (error()) {
            <p class="form-error" role="alert">{{ error() }}</p>
          }
          <div class="actions">
            <button mat-flat-button type="submit" [disabled]="form.invalid || submitting()">
              {{ submitting() ? t.sending : t.send }}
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
export class ForgotPasswordComponent {
  private readonly auth = inject(AuthService);
  protected readonly i18n = inject(LanguageService);
  protected readonly features = toSignal(this.auth.features());
  protected readonly submitting = signal(false);
  protected readonly sent = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]]
  });

  onSubmit(): void {
    if (this.form.invalid || this.submitting()) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set(null);
    this.auth.forgotPassword(this.form.getRawValue().email, this.i18n.language())
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.sent.set(true),
        error: (error: unknown) => {
          const t = this.i18n.t();
          this.error.set(tooManyMessage(error, t.errors) ?? errorMessage(error, t.recovery.unavailable, t.errors.unreachable));
        }
      });
  }
}
