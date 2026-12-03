import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-help',
  imports: [MatExpansionModule, MatIconModule],
  template: `
    @let t = i18n.t().help;
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">help</mat-icon> {{ t.title }}</h1>
      <mat-accordion>
        @for (item of t.questions; track $index) {
          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>{{ item.question }}</mat-panel-title>
            </mat-expansion-panel-header>
            <p>{{ item.answer }}</p>
          </mat-expansion-panel>
        }
      </mat-accordion>
      <p class="hint">
        {{ t.contactBefore }}
        <a href="https://jzulaika.com" target="_blank" rel="noopener noreferrer">jzulaika.com</a>.
      </p>
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HelpComponent {
  protected readonly i18n = inject(LanguageService);
}
