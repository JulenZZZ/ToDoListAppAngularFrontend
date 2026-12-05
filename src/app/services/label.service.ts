import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';
import { Label, LabelChanges } from '../models/label';
import { demoLabelName } from '../shared/demo-content';
import { AuthService } from './auth.service';
import { LanguageService } from './language.service';

/** The user's labels, shared by the task list, its filters and the edit dialog. */
@Injectable({
  providedIn: 'root'
})
export class LabelService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly i18n = inject(LanguageService);
  private readonly apiUrl = `${environment.apiUrl}/api/labels`;
  private readonly all = signal<Label[]>([]);

  /**
   * Sorted by name. In a demo, the sample labels the user has not renamed show in the current language,
   * like the rest of the app; the API keeps them as the demo made them.
   */
  readonly labels = computed(() => {
    const labels = this.all();
    if (!this.auth.user()?.isDemo) {
      return labels;
    }
    const demo = this.i18n.t().demo;
    return sortByName(
      labels.map(label => {
        const name = demoLabelName(label.name, demo);
        return name === label.name ? label : { ...label, name };
      })
    );
  });
  readonly byId = computed(() => new Map(this.labels().map(label => [label.id, label])));

  load(): Observable<Label[]> {
    return this.http.get<Label[]>(this.apiUrl).pipe(tap(labels => this.all.set(labels)));
  }

  create(label: LabelChanges): Observable<Label> {
    return this.http.post<Label>(this.apiUrl, label).pipe(tap(created => this.all.update(labels => sortByName([...labels, created]))));
  }

  update(id: number, changes: LabelChanges): Observable<Label> {
    return this.http
      .put<Label>(`${this.apiUrl}/${id}`, changes)
      .pipe(tap(updated => this.all.update(labels => sortByName(labels.map(l => (l.id === id ? updated : l))))));
  }

  /** Deletes the label; the API takes it off its tasks. */
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.all.update(labels => labels.filter(l => l.id !== id))),
      map(() => undefined)
    );
  }
}

function sortByName(labels: Label[]): Label[] {
  return [...labels].sort((a, b) => a.name.localeCompare(b.name));
}
