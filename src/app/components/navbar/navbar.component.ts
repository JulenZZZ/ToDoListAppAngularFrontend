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
import { ThemeService } from '../../services/theme.service';

interface NavItem {
  path: string;
  icon: string;
  label: string;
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
  protected readonly isLoggedIn = this.authService.isLoggedIn;
  protected readonly navItems: NavItem[] = [
    { path: '/task', icon: 'table', label: 'Tasks', requiresLogin: true },
    { path: '/analytics', icon: 'analytics', label: 'Analytics', requiresLogin: true },
    { path: '/settings', icon: 'settings', label: 'Settings', requiresLogin: false },
    { path: '/help', icon: 'help', label: 'Help', requiresLogin: false }
  ];

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
