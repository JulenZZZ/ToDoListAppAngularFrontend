import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-settings',
  imports: [MatSlideToggleModule, MatButtonModule, MatIconModule],
  template: `
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">settings</mat-icon> Settings</h1>

      <h2>Appearance</h2>
      <div class="setting">
        <mat-slide-toggle [checked]="theme.darkMode()" (change)="theme.setDarkMode($event.checked)">
          Dark mode
        </mat-slide-toggle>
      </div>
      <p class="hint">
        @if (theme.followsSystem()) {
          Following your system setting.
        } @else {
          Saved on this device.
          <button mat-button type="button" (click)="theme.useSystemTheme()">Use system setting</button>
        }
      </p>
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsComponent {
  protected readonly theme = inject(ThemeService);
}
