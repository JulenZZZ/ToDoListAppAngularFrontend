import { ChangeDetectionStrategy, Component, computed, inject, input, model, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { Label } from '../../models/label';
import { Priority } from '../../models/task';
import { LanguageService } from '../../services/language.service';
import { PRIORITIES, PRIORITY_KEYS } from '../../shared/priority';

/** Chips to show only some priorities and labels. A task matches one of the chosen priorities and any chosen label. */
@Component({
  selector: 'app-task-filters',
  imports: [MatChipsModule, MatIconModule, MatButtonModule],
  template: `
    @let t = i18n.t().tasks;
    <div class="group">
      <span class="group-title" id="filter-priority-title">{{ t.filterPriority }}</span>
      <mat-chip-listbox multiple aria-labelledby="filter-priority-title" [value]="priorities()"
        (change)="priorities.set($event.value)">
        @for (priority of priorityOptions; track priority) {
          <mat-chip-option [value]="priority" [class]="'priority-' + priority">
            @if (priority > 0) {
              <mat-icon matChipAvatar class="priority-flag" aria-hidden="true">flag</mat-icon>
            }
            {{ priorityName(priority) }}
          </mat-chip-option>
        }
      </mat-chip-listbox>
    </div>

    <div class="group">
      <span class="group-title" id="filter-labels-title">{{ t.filterLabels }}</span>
      @if (labels().length) {
        <mat-chip-listbox multiple aria-labelledby="filter-labels-title" [value]="labelIds()"
          (change)="labelIds.set($event.value)">
          @for (label of labels(); track label.id) {
            <mat-chip-option [value]="label.id" [class]="'label-option label-' + label.color">
              <span matChipAvatar class="label-dot" aria-hidden="true"></span>
              {{ label.name }}
            </mat-chip-option>
          }
        </mat-chip-listbox>
      } @else {
        <span class="hint">{{ t.noLabelsYet }}</span>
      }
    </div>

    <div class="actions">
      <button mat-button type="button" (click)="manage.emit()"><mat-icon>label</mat-icon> {{ t.manageLabels }}</button>
      @if (active()) {
        <button mat-button type="button" (click)="clear()"><mat-icon>filter_list_off</mat-icon> {{ t.clearFilters }}</button>
      }
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      border-radius: 16px;
      background: var(--mat-sys-surface-container-low);
    }

    .group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem 0.75rem;
    }

    .group-title {
      min-width: 5.5rem;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--mat-sys-on-surface-variant);
    }

    .hint {
      font-size: 0.85rem;
      font-style: italic;
      color: var(--mat-sys-on-surface-variant);
    }

    .label-dot {
      width: 12px;
      height: 12px;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskFiltersComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly priorityOptions = PRIORITIES;

  readonly labels = input.required<Label[]>();
  readonly priorities = model<Priority[]>([]);
  readonly labelIds = model<number[]>([]);
  readonly manage = output();

  protected readonly active = computed(() => this.priorities().length > 0 || this.labelIds().length > 0);

  protected priorityName(priority: Priority): string {
    return this.i18n.t().editDialog.priorities[PRIORITY_KEYS[priority]];
  }

  protected clear(): void {
    this.priorities.set([]);
    this.labelIds.set([]);
  }
}
