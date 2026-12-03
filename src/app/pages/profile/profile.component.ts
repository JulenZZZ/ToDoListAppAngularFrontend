import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    @let t = i18n.t().profile;
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">person</mat-icon> {{ t.title }}</h1>
      @if (user(); as user) {
        <dl>
          <dt>{{ t.name }}</dt>
          <dd>{{ user.name || '—' }}</dd>
          <dt>{{ t.email }}</dt>
          <dd>{{ user.email || '—' }}</dd>
          @if (sessionEnds()) {
            <dt>{{ t.sessionEnds }}</dt>
            <dd>{{ sessionEnds() }} {{ t.sessionNote }}</dd>
          }
        </dl>
      }
      <div class="actions">
        <a mat-stroked-button routerLink="/settings"><mat-icon>settings</mat-icon> {{ t.settings }}</a>
        <button mat-flat-button type="button" (click)="logout()"><mat-icon>logout</mat-icon> {{ t.logOut }}</button>
      </div>
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly i18n = inject(LanguageService);
  protected readonly user = this.authService.user;
  protected readonly sessionEnds = computed(() => {
    const expiresAt = this.user()?.expiresAt;
    return expiresAt
      ? new Date(expiresAt).toLocaleTimeString(this.i18n.locale(), { hour: '2-digit', minute: '2-digit' })
      : null;
  });

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
