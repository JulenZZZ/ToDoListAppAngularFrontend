import { animate, style, transition, trigger } from '@angular/animations';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { DemoButtonComponent } from '../components/auth/demo-button/demo-button.component';
import { AuthService } from '../services/auth.service';
import { LanguageService } from '../services/language.service';

/** One per feature in the translations, in the same order. */
const FEATURE_ICONS = [
  'check_circle', 'speed', 'event', 'label', 'checklist', 'local_fire_department',
  'cloud_done', 'lock', 'download', 'translate', 'dark_mode', 'install_mobile'
];

@Component({
  selector: 'app-landing',
  imports: [MatIconModule, MatButtonModule, RouterLink, DemoButtonComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class LandingComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly loggedIn = inject(AuthService).isLoggedIn;
  protected readonly features = computed(() =>
    this.i18n.t().landing.features.map((feature, index) => ({ ...feature, icon: FEATURE_ICONS[index] }))
  );
}
