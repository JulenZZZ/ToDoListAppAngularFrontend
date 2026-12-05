import { ChangeDetectionStrategy, Component, inject, input, model } from '@angular/core';
import { LABEL_COLORS, LabelColor } from '../../models/label';
import { LanguageService } from '../../services/language.service';

/** The label colors as a row of swatches; arrow keys move between them, like radio buttons. */
@Component({
  selector: 'app-color-picker',
  template: `
    <div class="swatches" role="radiogroup" [attr.aria-label]="label()">
      @for (color of colors; track color) {
        <button
          type="button"
          role="radio"
          [class]="'swatch label-' + color"
          [class.selected]="color === value()"
          [attr.aria-checked]="color === value()"
          [attr.aria-label]="i18n.t().labels.colors[color]"
          [attr.title]="i18n.t().labels.colors[color]"
          [tabindex]="color === value() ? 0 : -1"
          (click)="value.set(color)"
          (keydown)="onKey($event, color)"></button>
      }
    </div>
  `,
  styles: `
    .swatches {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .swatch {
      width: 28px;
      height: 28px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      cursor: pointer;
      background: var(--label-color);
      box-shadow: 0 0 0 2px var(--mat-sys-surface);
      transition: box-shadow 120ms ease;

      &.selected {
        box-shadow: 0 0 0 2px var(--mat-sys-surface), 0 0 0 4px var(--label-color);
      }

      &:focus-visible {
        outline: 2px solid var(--mat-sys-primary);
        outline-offset: 4px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ColorPickerComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly colors = LABEL_COLORS;
  readonly value = model<LabelColor>('blue');
  /** Accessible name of the group. */
  readonly label = input.required<string>();

  protected onKey(event: KeyboardEvent, current: LabelColor): void {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) {
      return;
    }
    event.preventDefault();
    const index = (this.colors.indexOf(current) + step + this.colors.length) % this.colors.length;
    this.value.set(this.colors[index]);
    const group = (event.target as HTMLElement).parentElement;
    group?.querySelectorAll<HTMLButtonElement>('.swatch')[index]?.focus();
  }
}
