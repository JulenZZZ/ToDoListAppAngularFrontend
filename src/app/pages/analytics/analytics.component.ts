import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { Task } from '../../models/task';
import { daysUntil } from '../../shared/due-date';
import { LanguageService } from '../../services/language.service';
import { TaskService } from '../../services/task.service';
import { errorMessage } from '../../shared/http-error';

@Component({
  selector: 'app-analytics',
  imports: [RouterLink, MatIconModule, MatProgressBarModule],
  template: `
    @let t = i18n.t().analytics;
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">analytics</mat-icon> {{ t.title }}</h1>

      @if (loading()) {
        <mat-progress-bar mode="indeterminate" [attr.aria-label]="t.loading"></mat-progress-bar>
      } @else if (error()) {
        <p class="hint">{{ error() }}</p>
      } @else if (stats().total === 0) {
        <p class="hint">{{ t.emptyBefore }} <a routerLink="/task">{{ t.emptyLink }}</a> {{ t.emptyAfter }}</p>
      } @else {
        <div class="stats">
          <div class="stat">
            <span class="stat-value">{{ stats().total }}</span>
            <span class="stat-label">{{ t.total }}</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats().pending }}</span>
            <span class="stat-label">{{ t.pending }}</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats().completed }}</span>
            <span class="stat-label">{{ t.completed }}</span>
          </div>
          <div class="stat" [class.stat-alert]="stats().overdue > 0">
            <span class="stat-value">{{ stats().overdue }}</span>
            <span class="stat-label">{{ t.overdue }}</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats().dueToday }}</span>
            <span class="stat-label">{{ t.dueToday }}</span>
          </div>
        </div>

        <h2>{{ t.completion }}</h2>
        <mat-progress-bar mode="determinate" [value]="stats().rate * 100" [attr.aria-label]="t.completedTasks"></mat-progress-bar>
        <p class="hint">{{ t.done(percent()) }}</p>
      }
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnalyticsComponent {
  protected readonly i18n = inject(LanguageService);
  private readonly tasks = signal<Task[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly stats = computed(() => {
    const total = this.tasks().length;
    const completed = this.tasks().filter(task => task.completed).length;
    const dueIn = this.tasks()
      .filter(task => !task.completed && task.dueDate)
      .map(task => daysUntil(task.dueDate!));
    return {
      total,
      completed,
      pending: total - completed,
      overdue: dueIn.filter(days => days < 0).length,
      dueToday: dueIn.filter(days => days === 0).length,
      rate: total ? completed / total : 0
    };
  });

  protected readonly percent = computed(() =>
    new Intl.NumberFormat(this.i18n.locale(), { style: 'percent' }).format(this.stats().rate)
  );

  constructor() {
    inject(TaskService).getTasksByUser().subscribe({
      next: tasks => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        const t = this.i18n.t().errors;
        this.error.set(errorMessage(error, t.loadTasks, t.unreachable));
        this.loading.set(false);
      }
    });
  }
}
