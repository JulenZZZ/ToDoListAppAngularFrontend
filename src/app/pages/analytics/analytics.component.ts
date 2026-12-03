import { PercentPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { Task } from '../../models/task';
import { daysUntil } from '../../shared/due-date';
import { TaskService } from '../../services/task.service';
import { errorMessage } from '../../shared/http-error';

@Component({
  selector: 'app-analytics',
  imports: [PercentPipe, RouterLink, MatIconModule, MatProgressBarModule],
  template: `
    <section class="page-card">
      <h1><mat-icon aria-hidden="true">analytics</mat-icon> Analytics</h1>

      @if (loading()) {
        <mat-progress-bar mode="indeterminate" aria-label="Loading tasks"></mat-progress-bar>
      } @else if (error()) {
        <p class="hint">{{ error() }}</p>
      } @else if (stats().total === 0) {
        <p class="hint">No tasks yet. <a routerLink="/task">Add your first task</a> to see your progress.</p>
      } @else {
        <div class="stats">
          <div class="stat">
            <span class="stat-value">{{ stats().total }}</span>
            <span class="stat-label">Total tasks</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats().pending }}</span>
            <span class="stat-label">Pending</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats().completed }}</span>
            <span class="stat-label">Completed</span>
          </div>
          <div class="stat" [class.stat-alert]="stats().overdue > 0">
            <span class="stat-value">{{ stats().overdue }}</span>
            <span class="stat-label">Overdue</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats().dueToday }}</span>
            <span class="stat-label">Due today</span>
          </div>
        </div>

        <h2>Completion</h2>
        <mat-progress-bar mode="determinate" [value]="stats().rate * 100" aria-label="Completed tasks"></mat-progress-bar>
        <p class="hint">{{ stats().rate | percent }} of your tasks are done.</p>
      }
    </section>
  `,
  styleUrl: '../page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnalyticsComponent {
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

  constructor() {
    inject(TaskService).getTasksByUser().subscribe({
      next: tasks => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.error.set(errorMessage(error, 'Could not load your tasks.'));
        this.loading.set(false);
      }
    });
  }
}
