import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LANGUAGES, Translations } from '../../i18n/translations';
import { LanguageService } from '../../services/language.service';
import { ThemeService } from '../../services/theme.service';

interface NavItem {
  path: string;
  icon: string;
  label: keyof Translations['nav'];
  requiresLogin: boolean;
}

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule,
    MatTooltipModule
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(LanguageService);
  protected readonly languages = LANGUAGES;
  protected readonly isLoggedIn = this.authService.isLoggedIn;
  protected readonly user = this.authService.user;
  protected readonly navItems: NavItem[] = [
    { path: '/task', icon: 'table', label: 'tasks', requiresLogin: true },
    { path: '/analytics', icon: 'analytics', label: 'analytics', requiresLogin: true },
    { path: '/settings', icon: 'settings', label: 'settings', requiresLogin: false },
    { path: '/help', icon: 'help', label: 'help', requiresLogin: false }
  ];

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
