import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../models/task';
@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = "https://localhost:7089/api/tasks"

  constructor(private http: HttpClient) { }

  getTasksByUser(): Observable<Task[]>{

    return this.http.get<Task[]>(this.apiUrl);

  }

  getTaskById(id:number): Observable<Task>{

    return this.http.get<Task>(`${this.apiUrl}/${id}`)

  }

  createTask(task: Task): Observable<Task>{

    return this.http.post<Task>(this.apiUrl,task);

  }

  deleteTask(id: number): Observable<void>{

    return this.http.delete<void>(`${this.apiUrl}/${id}`);

  }

  editTask(id:number, task:Task): Observable<void>{

    return this.http.put<void>(`${this.apiUrl}/${id}`, task);
    
  }

  
}
