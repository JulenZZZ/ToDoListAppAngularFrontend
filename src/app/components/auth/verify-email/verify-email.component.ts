import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';

/** Opened from the link in the verification email: /verify-email?user=…&token=… */
@Component({
  selector: 'app-verify-email',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, RouterLink],
  template: `
    @let t = i18n.t().recovery;
    <div class="auth-container">
      <div class="auth-form" role="status">
        <h2 class="title">{{ t.verifyTitle }}</h2>
        @switch (state()) {
          @case ('working') {
            <mat-spinner diameter="40" class="centered" />
            <p class="hint centered-text">{{ t.verifying }}</p>
          }
          @case ('done') {
            <p class="form-note"><mat-icon aria-hidden="true">verified</mat-icon> {{ t.verified }}</p>
          }
          @case ('failed') {
            <p class="form-note">{{ t.invalidLink }}</p>
          }
        }
        @if (state() !== 'working') {
          <div class="actions">
            @if (loggedIn()) {
              <a mat-flat-button routerLink="/task">{{ t.goToTasks }}</a>
            } @else {
              <a mat-flat-button routerLink="/login">{{ i18n.t().auth.logIn }}</a>
            }
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: '../auth-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VerifyEmailComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly query = inject(ActivatedRoute).snapshot.queryParamMap;
  protected readonly i18n = inject(LanguageService);
  protected readonly loggedIn = this.auth.isLoggedIn;
  protected readonly state = signal<'working' | 'done' | 'failed'>('working');

  ngOnInit(): void {
    const userId = this.query.get('user');
    const token = this.query.get('token');
    if (!userId || !token) {
      this.state.set('failed');
      return;
    }
    this.auth.confirmEmail(userId, token).subscribe({
      next: () => this.state.set('done'),
      error: () => this.state.set('failed')
    });
  }
}
