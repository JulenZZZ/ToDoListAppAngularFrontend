import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';
import { Label, LabelChanges } from '../models/label';

/** The user's labels, shared by the task list, its filters and the edit dialog. */
@Injectable({
  providedIn: 'root'
})
export class LabelService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/api/labels`;
  private readonly all = signal<Label[]>([]);

  /** Sorted by name, as the API returns them. */
  readonly labels = this.all.asReadonly();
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
  return labels.sort((a, b) => a.name.localeCompare(b.name));
}
