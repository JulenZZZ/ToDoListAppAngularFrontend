import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { PASSWORD_PATTERN } from '../../components/auth/register/register.component';
import { AccountService } from '../../services/account.service';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';
import { errorMessage, identityErrorCodes, tooManyMessage } from '../../shared/http-error';
import { DeleteAccountDialogComponent } from './delete-account-dialog.component';

@Component({
  selector: 'app-profile',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['../page.scss', './profile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {
  private readonly auth = inject(AuthService);
  private readonly account = inject(AccountService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly i18n = inject(LanguageService);
  protected readonly user = this.auth.user;
  protected readonly features = toSignal(this.auth.features());
  protected readonly busy = signal<'name' | 'password' | 'verification' | 'export' | null>(null);

  protected readonly nameForm = this.fb.group({ name: ['', [Validators.required, Validators.maxLength(50)]] });
  protected readonly passwordForm = this.fb.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(6), Validators.pattern(PASSWORD_PATTERN)]]
  });

  constructor() {
    // Fills the name field once the user is known (and again if it changes elsewhere)
    effect(() => {
      const name = this.user()?.name;
      if (name !== undefined && !this.nameForm.dirty) {
        this.nameForm.setValue({ name });
      }
    });
  }

  saveName(): void {
    const name = this.nameForm.getRawValue().name.trim();
    if (this.nameForm.invalid || !name || this.busy()) {
      return;
    }
    this.busy.set('name');
    this.account.updateName(name)
      .pipe(finalize(() => this.busy.set(null)))
      .subscribe({
        next: user => {
          this.nameForm.reset({ name: user.name });
          this.notify(this.i18n.t().profile.nameSaved);
        },
        error: error => this.fail(error)
      });
  }

  changePassword(): void {
    if (this.passwordForm.invalid || this.busy()) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    const { currentPassword, newPassword } = this.passwordForm.getRawValue();
    this.busy.set('password');
    this.account.changePassword(currentPassword, newPassword)
      .pipe(finalize(() => this.busy.set(null)))
      .subscribe({
        next: () => {
          this.passwordForm.reset();
          this.notify(this.i18n.t().profile.passwordChanged);
        },
        error: error => {
          if (identityErrorCodes(error).includes('PasswordMismatch')) {
            this.passwordForm.controls.currentPassword.setErrors({ wrong: true });
            return;
          }
          this.fail(error);
        }
      });
  }

  sendVerification(): void {
    this.busy.set('verification');
    this.account.sendVerificationEmail(this.i18n.language())
      .pipe(finalize(() => this.busy.set(null)))
      .subscribe({
        next: () => this.notify(this.i18n.t().profile.verificationSent),
        error: error => this.fail(error)
      });
  }

  exportData(): void {
    this.busy.set('export');
    this.account.exportData()
      .pipe(finalize(() => this.busy.set(null)))
      .subscribe({
        next: blob => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'todolistapp-data.json';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url));
        },
        error: error => this.fail(error, this.i18n.t().profile.exportError)
      });
  }

  deleteAccount(): void {
    this.dialog
      .open(DeleteAccountDialogComponent, {
        width: '440px',
        maxWidth: '95vw',
        autoFocus: 'first-tabbable',
        data: { demo: !!this.user()?.isDemo }
      })
      .afterClosed()
      .subscribe(deleted => {
        if (deleted) {
          this.notify(this.i18n.t().deleteDialog.deleted);
          this.router.navigate(['/']);
        }
      });
  }

  /** Leaves the demo (it is deleted later anyway) and opens the sign-up page. */
  createOwnAccount(): void {
    this.auth.logout();
    this.router.navigate(['/register']);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  private notify(message: string): void {
    this.snackBar.open(message, this.i18n.t().app.close, { duration: 4000 });
  }

  private fail(error: unknown, fallback = this.i18n.t().profile.saveError): void {
    const t = this.i18n.t();
    this.snackBar.open(tooManyMessage(error, t.errors) ?? errorMessage(error, fallback, t.errors.unreachable), t.app.close, {
      duration: 6000
    });
  }
}
