import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SwUpdate } from '@angular/service-worker';
import { filter } from 'rxjs';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AuthService } from './services/auth.service';
import { LanguageService } from './services/language.service';
import { ServerStatusService } from './services/server-status.service';

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, MatIconModule, MatProgressBarModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:online)': 'online.set(true)',
    '(window:offline)': 'online.set(false)'
  }
})
export class AppComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly online = signal(navigator.onLine);
  protected readonly serverStatus = inject(ServerStatusService);

  constructor() {
    // Fills in the user's name and email; renews the session or ends it if it has expired
    const auth = inject(AuthService);
    if (auth.isLoggedIn()) {
      auth.loadUser().subscribe({ error: () => undefined });
    }

    const snackBar = inject(MatSnackBar);
    // Only present in production builds, where the service worker runs
    const updates = inject(SwUpdate, { optional: true });
    if (updates?.isEnabled) {
      updates.versionUpdates
        .pipe(
          filter(event => event.type === 'VERSION_READY'),
          takeUntilDestroyed()
        )
        .subscribe(() =>
          snackBar
            .open(this.i18n.t().app.updateReady, this.i18n.t().app.reload)
            .onAction()
            .subscribe(() => location.reload())
        );
    }
  }
}
