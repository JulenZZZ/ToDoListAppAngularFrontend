import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Subtask } from '../../models/task';
import { LanguageService } from '../../services/language.service';

export interface SubtaskToggle {
  subtask: Subtask;
  completed: boolean;
}

/** A card's checklist: a progress bar that opens the list, where each item can be ticked. */
@Component({
  selector: 'app-task-checklist',
  imports: [MatCheckboxModule, MatIconModule, MatProgressBarModule],
  template: `
    @let items = subtasks();
    <button
      type="button"
      class="summary"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="listId()"
      [attr.aria-label]="i18n.t().tasks.checklist(done(), items.length)"
      (click)="open.set(!open())"
      (mousedown)="$event.stopPropagation()"
      (touchstart)="$event.stopPropagation()">
      <mat-icon aria-hidden="true">checklist</mat-icon>
      <mat-progress-bar mode="determinate" [value]="percent()" aria-hidden="true" />
      <span class="count" aria-hidden="true">{{ done() }}/{{ items.length }}</span>
      <mat-icon class="chevron" [class.open]="open()" aria-hidden="true">expand_more</mat-icon>
    </button>
    @if (open()) {
      <ul class="items" [id]="listId()">
        @for (item of items; track item.id) {
          <li>
            <mat-checkbox
              [checked]="item.completed"
              (change)="onChange($event, item)"
              (mousedown)="$event.stopPropagation()"
              (touchstart)="$event.stopPropagation()">
              <span class="item-title" [class.done]="item.completed">{{ item.title }}</span>
            </mat-checkbox>
          </li>
        }
      </ul>
    }
  `,
  styles: `
    :host {
      display: block;
      margin-top: 0.5rem;
    }

    .summary {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.35rem 0.25rem;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--mat-sys-on-surface-variant);
      font: inherit;
      font-size: 0.85rem;
      cursor: pointer;

      &:hover {
        background: color-mix(in srgb, var(--mat-sys-on-surface) 6%, transparent);
      }

      &:focus-visible {
        outline: 2px solid var(--mat-sys-primary);
        outline-offset: 2px;
      }

      mat-icon {
        flex: none;
        width: 20px;
        height: 20px;
        font-size: 20px;
      }
    }

    mat-progress-bar {
      flex: 1;
      border-radius: 4px;
      --mat-progress-bar-track-height: 6px;
      --mat-progress-bar-active-indicator-height: 6px;
    }

    .count {
      font-variant-numeric: tabular-nums;
    }

    .chevron {
      transition: transform 150ms ease;

      &.open {
        transform: rotate(180deg);
      }
    }

    /* A list reads best from the left, even on centered cards */
    .items {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      margin: 0.25rem 0 0;
      padding: 0;
      list-style: none;
      text-align: start;
    }

    .item-title {
      overflow-wrap: anywhere;

      &.done {
        text-decoration: line-through;
        color: var(--mat-sys-on-surface-variant);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskChecklistComponent {
  protected readonly i18n = inject(LanguageService);

  readonly taskId = input.required<number>();
  readonly subtasks = input.required<Subtask[]>();
  readonly toggled = output<SubtaskToggle>();

  protected readonly open = signal(false);
  protected readonly listId = computed(() => `checklist-${this.taskId()}`);
  protected readonly done = computed(() => this.subtasks().filter(item => item.completed).length);
  /**
   * The box shows what the task holds, not what was clicked: the card updates the item, and if saving
   * fails and the card puts it back, the box goes back too.
   */
  protected onChange(event: MatCheckboxChange, item: Subtask): void {
    event.source.checked = item.completed;
    this.toggled.emit({ subtask: item, completed: event.checked });
  }

  protected readonly percent = computed(() => (this.subtasks().length ? (100 * this.done()) / this.subtasks().length : 0));
}
