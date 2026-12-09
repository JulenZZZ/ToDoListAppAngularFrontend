import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { CompletionStats } from '../../models/stats';
import { Task } from '../../models/task';
import { daysUntil, toIsoDate } from '../../shared/due-date';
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
      } @else if (stats().total === 0 && !history()?.totalCompleted) {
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

        @if (stats().total > 0) {
          <h2>{{ t.completion }}</h2>
          <mat-progress-bar mode="determinate" [value]="stats().rate * 100" [attr.aria-label]="t.completedTasks"></mat-progress-bar>
          <p class="hint">{{ t.done(percent()) }}</p>
        }

        @if (history(); as history) {
          <h2>{{ t.progress }}</h2>
          <div class="stats">
            <div class="stat">
              <span class="stat-value"><mat-icon class="streak-icon" aria-hidden="true">local_fire_department</mat-icon>{{ history.currentStreak }}</span>
              <span class="stat-label">{{ t.streak }}</span>
            </div>
            <div class="stat">
              <span class="stat-value">{{ history.longestStreak }}</span>
              <span class="stat-label">{{ t.bestStreak }}</span>
            </div>
            <div class="stat">
              <span class="stat-value">{{ history.weeks.at(-1)?.count ?? 0 }}</span>
              <span class="stat-label">{{ t.thisWeek }}</span>
            </div>
            <div class="stat">
              <span class="stat-value">{{ history.totalCompleted }}</span>
              <span class="stat-label">{{ t.allTime }}</span>
            </div>
          </div>

          <h2 id="per-week">{{ t.perWeek }}</h2>
          @if (history.totalCompleted === 0) {
            <p class="hint">{{ t.noHistory }}</p>
          } @else {
            <div class="chart" role="list" aria-labelledby="per-week">
              @for (week of weeks(); track week.start; let last = $last, i = $index) {
                <div class="week" role="listitem" [style.--i]="i" tabindex="0" [attr.aria-label]="t.weekBar(week.label, week.count)">
                  <span class="tip" aria-hidden="true">{{ t.weekBar(week.label, week.count) }}</span>
                  <div class="plot" aria-hidden="true">
                    @if (last || week.count === peak()) {
                      <span class="value">{{ week.count }}</span>
                    }
                    <div class="bar" [class.current]="last" [style.height.%]="week.height"></div>
                  </div>
                  <span class="axis" aria-hidden="true">{{ week.short }}</span>
                </div>
              }
            </div>
            @if (stats().completed > history.totalCompleted) {
              <p class="hint small">{{ t.untracked }}</p>
            }
          }
        }
      }
    </section>
  `,
  styleUrls: ['../page.scss', './analytics.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnalyticsComponent {
  protected readonly i18n = inject(LanguageService);
  private readonly tasks = signal<Task[]>([]);
  protected readonly history = signal<CompletionStats | null>(null);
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

  /** The busiest week, which sets the chart's scale and gets its number shown. */
  protected readonly peak = computed(() => Math.max(0, ...(this.history()?.weeks ?? []).map(week => week.count)));

  protected readonly weeks = computed(() => {
    const locale = this.i18n.locale();
    const long = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' });
    const short = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });
    const peak = this.peak() || 1;
    return (this.history()?.weeks ?? []).map(week => {
      const [year, month, day] = week.start.split('-').map(Number);
      const start = new Date(year, month - 1, day);
      return {
        start: week.start,
        count: week.count,
        label: long.format(start),
        short: short.format(start),
        height: (week.count / peak) * 100
      };
    });
  });

  constructor() {
    const taskService = inject(TaskService);
    let pending = 2;
    const loaded = () => {
      if (--pending === 0) {
        this.loading.set(false);
      }
    };
    taskService.getTasksByUser().subscribe({
      next: tasks => {
        this.tasks.set(tasks);
        loaded();
      },
      error: (error: unknown) => {
        const t = this.i18n.t().errors;
        this.error.set(errorMessage(error, t.loadTasks, t.unreachable));
        loaded();
      }
    });
    // The history is extra: without it the page still shows the tasks as they are
    taskService.getStats(toIsoDate(new Date())!).subscribe({
      next: history => {
        this.history.set(history);
        loaded();
      },
      error: () => loaded()
    });
  }
}
