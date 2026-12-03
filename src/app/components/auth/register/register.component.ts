import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';
import { errorMessage, tooManyMessage } from '../../../shared/http-error';

/** Same rules as the API (ASP.NET Identity defaults). */
export const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/;

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: '../auth-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegisterComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly i18n = inject(LanguageService);

  protected readonly submitting = signal(false);
  protected readonly registerForm = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.pattern(PASSWORD_PATTERN)]]
  });

  onSubmit(): void {
    if (this.registerForm.invalid || this.submitting()) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { name, email, password } = this.registerForm.getRawValue();
    this.submitting.set(true);
    this.authService.register({ name: name.trim(), email, password, language: this.i18n.language() })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          const t = this.i18n.t();
          // The API sends the verification email only when it has email configured
          this.authService.features().subscribe(({ email }) =>
            this.snackBar.open(email ? t.auth.registeredVerify : t.auth.registered, t.app.close, { duration: 5000 })
          );
          this.router.navigate(['/task']);
        },
        error: (error: unknown) => {
          const t = this.i18n.t();
          const message = tooManyMessage(error, t.errors) ?? errorMessage(error, t.errors.register, t.errors.unreachable);
          this.snackBar.open(message, t.app.close, { duration: 6000 });
        }
      });
  }
}
