import { Injectable, signal } from '@angular/core';
import { defer, finalize, Observable } from 'rxjs';

/** After this long without an answer, the server is probably starting up. */
export const SLOW_AFTER_MS = 3000;

/**
 * Notices when the API takes long to answer. The free Azure plan stops the server when nobody uses it,
 * and the first request then waits while it starts (up to about 45 seconds).
 */
@Injectable({
  providedIn: 'root'
})
export class ServerStatusService {
  private pending = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly isSlow = signal(false);

  /** True while some request to the API has been waiting for more than SLOW_AFTER_MS. */
  readonly slow = this.isSlow.asReadonly();

  track<T>(request: Observable<T>): Observable<T> {
    return defer(() => {
      this.started();
      return request.pipe(finalize(() => this.finished()));
    });
  }

  private started(): void {
    this.pending++;
    if (this.pending === 1) {
      this.timer = setTimeout(() => this.isSlow.set(true), SLOW_AFTER_MS);
    }
  }

  private finished(): void {
    this.pending--;
    if (this.pending === 0) {
      clearTimeout(this.timer);
      this.isSlow.set(false);
    }
  }
}
