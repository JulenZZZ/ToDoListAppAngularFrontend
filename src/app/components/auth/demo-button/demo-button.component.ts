import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';
import { errorMessage, tooManyMessage } from '../../../shared/http-error';

/** Starts a demo account with sample tasks and opens them: the app without signing up. */
@Component({
  selector: 'app-demo-button',
  imports: [MatButtonModule, MatIconModule],
  template: `
    @let t = i18n.t().auth;
    <button mat-stroked-button type="button" [class]="appearance()" (click)="start()" [disabled]="starting()">
      <mat-icon>play_circle</mat-icon> {{ starting() ? t.startingDemo : t.tryDemo }}
    </button>
  `,
  styles: `
    :host { display: contents; }
    .on-dark {
      height: 48px;
      padding: 0 1.75rem;
      font-size: 1rem;
      --mdc-outlined-button-label-text-color: #fff;
      --mdc-outlined-button-outline-color: rgba(255, 255, 255, 0.8);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DemoButtonComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly i18n = inject(LanguageService);

  /** `on-dark` for the landing page's coloured header. */
  readonly appearance = input<'default' | 'on-dark'>('default');
  protected readonly starting = signal(false);

  start(): void {
    if (this.starting()) {
      return;
    }
    this.starting.set(true);
    this.auth.demo(this.i18n.language())
      .pipe(finalize(() => this.starting.set(false)))
      .subscribe({
        next: () => {
          const t = this.i18n.t();
          this.snackBar.open(t.auth.demoStarted, t.app.close, { duration: 6000 });
          this.router.navigate(['/task']);
        },
        error: (error: unknown) => {
          const t = this.i18n.t();
          this.snackBar.open(tooManyMessage(error, t.errors) ?? errorMessage(error, t.errors.demo, t.errors.unreachable), t.app.close, {
            duration: 6000
          });
        }
      });
  }
}
