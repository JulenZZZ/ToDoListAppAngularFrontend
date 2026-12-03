import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { LANGUAGES } from '../../i18n/translations';
import { LanguageService } from '../../services/language.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-settings',
  imports: [MatSlideToggleModule, MatButtonModule, MatButtonToggleModule, MatIconModule],
  template: `
    @let t = i18n.t().settings;
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">settings</mat-icon> {{ t.title }}</h1>

      <h2 id="language-heading">{{ t.language }}</h2>
      <mat-button-toggle-group
        [value]="i18n.language()"
        (change)="i18n.setLanguage($event.value)"
        aria-labelledby="language-heading"
        hideSingleSelectionIndicator>
        @for (language of languages; track language.code) {
          <mat-button-toggle [value]="language.code" [attr.lang]="language.code">{{ language.label }}</mat-button-toggle>
        }
      </mat-button-toggle-group>

      <h2>{{ t.appearance }}</h2>
      <div class="setting">
        <mat-slide-toggle [checked]="theme.darkMode()" (change)="theme.setDarkMode($event.checked)">
          {{ t.darkMode }}
        </mat-slide-toggle>
      </div>
      <p class="hint">
        @if (theme.followsSystem()) {
          {{ t.followingSystem }}
        } @else {
          {{ t.savedOnDevice }}
          <button mat-button type="button" (click)="theme.useSystemTheme()">{{ t.useSystem }}</button>
        }
      </p>
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(LanguageService);
  protected readonly languages = LANGUAGES;
}
