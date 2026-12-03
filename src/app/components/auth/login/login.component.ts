import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';
import { errorMessage, tooManyMessage } from '../../../shared/http-error';
import { DemoButtonComponent } from '../demo-button/demo-button.component';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, RouterLink, DemoButtonComponent],
  templateUrl: './login.component.html',
  styleUrl: '../auth-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly i18n = inject(LanguageService);

  protected readonly submitting = signal(false);
  /** Arrived here because the session could not be renewed. */
  protected readonly expired = inject(ActivatedRoute).snapshot.queryParamMap.has('expired');
  protected readonly loginForm = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onSubmit(): void {
    if (this.loginForm.invalid || this.submitting()) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.authService.login(this.loginForm.getRawValue())
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          const t = this.i18n.t();
          this.snackBar.open(t.auth.loggedIn, t.app.close, { duration: 3000 });
          this.router.navigate(['/task']);
        },
        error: (error: unknown) => {
          const t = this.i18n.t();
          const message = error instanceof HttpErrorResponse && error.status === 401
            ? t.auth.wrongCredentials
            : tooManyMessage(error, t.errors) ?? errorMessage(error, t.errors.logIn, t.errors.unreachable);
          this.snackBar.open(message, t.app.close, { duration: 5000 });
        }
      });
  }
}
