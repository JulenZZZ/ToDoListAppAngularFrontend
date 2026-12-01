import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  imports: [DatePipe, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">person</mat-icon> Profile</h1>
      @if (user(); as user) {
        <dl>
          <dt>Name</dt>
          <dd>{{ user.name || '—' }}</dd>
          <dt>Email</dt>
          <dd>{{ user.email || '—' }}</dd>
          @if (user.expiresAt) {
            <dt>Session ends</dt>
            <dd>{{ user.expiresAt | date: 'shortTime' }} (sessions last one hour)</dd>
          }
        </dl>
      }
      <div class="actions">
        <a mat-stroked-button routerLink="/settings"><mat-icon>settings</mat-icon> Settings</a>
        <button mat-flat-button type="button" (click)="logout()"><mat-icon>logout</mat-icon> Log out</button>
      </div>
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly user = this.authService.user;

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
