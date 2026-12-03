import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';
import { NewTask, Task, TaskChanges } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/api/tasks`;

  getTasksByUser(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/user`);
  }

  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  createTask(task: NewTask): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  updateTask(id: number, changes: TaskChanges): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, changes);
  }

  /** Saves the user's order: the ids of their tasks, first to last. */
  reorderTasks(ids: number[]): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/order`, ids);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<unknown>(`${this.apiUrl}/${id}`).pipe(map(() => undefined));
  }
}
